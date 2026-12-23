import connection from "@ohos:net.connection";
import socket from "@ohos:net.socket";
import type { BusinessError } from "@ohos:base";
import hilog from "@ohos:hilog";
import { errorMessage } from "@normalized:N&&&entry/src/main/ets/common/JsonUtil&";
function isIpv4Literal(host: string): boolean {
    const parts: Array<string> = host.split('.');
    if (parts.length !== 4) {
        return false;
    }
    for (const part of parts) {
        if (part.length === 0 || part.length > 3) {
            return false;
        }
        for (let i = 0; i < part.length; i++) {
            const c: number = part.charCodeAt(i);
            if (c < 48 || c > 57) {
                return false;
            }
        }
        const value: number = parseInt(part, 10);
        if (value < 0 || value > 255) {
            return false;
        }
    }
    return true;
}
function addressFamily(address: string): number {
    return address.indexOf(':') >= 0 ? 2 : 1;
}
/**
 * 对 HarmonyOS TLSSocket / TCPSocket 的统一封装。
 * 两者事件模型一致，差异仅在发送入参与建连选项。
 *
 * 建连策略：优先用域名直连（保留 TLS SNI 与证书主机名校验）；
 * 若系统 socket 不支持域名，则通过 connection.getAddressesByName 解析出 IP 重试。
 */
export class MailSocket {
    private tls: socket.TLSSocket | undefined = undefined;
    private tcp: socket.TCPSocket | undefined = undefined;
    private dataHandler: (chunk: Uint8Array) => void = (chunk: Uint8Array) => { };
    private errorHandler: (err: Error) => void = (err: Error) => { };
    private closeHandler: () => void = () => { };
    private isOpen: boolean = false;
    setCallbacks(data: (chunk: Uint8Array) => void, error: (err: Error) => void, close: () => void): void {
        this.dataHandler = data;
        this.errorHandler = error;
        this.closeHandler = close;
    }
    async connect(host: string, port: number, useTls: boolean): Promise<void> {
        const cleanHost: string = host.trim();
        if (cleanHost.length === 0) {
            throw new Error('服务器地址不能为空');
        }
        if (port <= 0 || port > 65535) {
            throw new Error('服务器端口不正确');
        }
        // 先直接按域名建连：TLS 可保留 SNI 与证书主机名校验，且部分设备 DNS 预解析可能长时间阻塞。
        // 仅当域名直连失败时，再尝试解析出 IP 重试。
        let lastError: Error | null = null;
        try {
            if (useTls) {
                await this.openTls(cleanHost, port, false);
            }
            else {
                await this.openTcp(cleanHost, port);
            }
            this.isOpen = true;
            return;
        }
        catch (err) {
            lastError = new Error(errorMessage(err));
            hilog.warn(0x0000, 'MuYuMail', 'direct connect failed: %{public}s', lastError.message);
            this.closeInternal();
        }
        if (!isIpv4Literal(cleanHost) && cleanHost.indexOf(':') < 0) {
            const resolved: Array<string> = await this.resolveAddresses(cleanHost);
            for (const target of resolved) {
                try {
                    if (useTls) {
                        await this.openTls(target, port, true);
                    }
                    else {
                        await this.openTcp(target, port);
                    }
                    this.isOpen = true;
                    return;
                }
                catch (err) {
                    lastError = new Error(errorMessage(err));
                    hilog.warn(0x0000, 'MuYuMail', 'ip connect failed: %{public}s', lastError.message);
                    this.closeInternal();
                }
            }
        }
        const detail: string = lastError !== null ? '（' + lastError.message + '）' : '';
        throw new Error('无法连接 ' + cleanHost + ':' + port + detail);
    }
    private resolveAddresses(host: string): Promise<Array<string>> {
        return new Promise<Array<string>>((resolve: (value: Array<string>) => void) => {
            let done: boolean = false;
            const timer: number = setTimeout(() => {
                if (!done) {
                    done = true;
                    resolve([]);
                }
            }, 3000);
            try {
                connection.getAddressesByName(host).then((list: Array<connection.NetAddress>) => {
                    if (done) {
                        return;
                    }
                    done = true;
                    clearTimeout(timer);
                    const out: Array<string> = [];
                    for (const item of list) {
                        if (item.address.length > 0 && out.indexOf(item.address) < 0) {
                            out.push(item.address);
                        }
                    }
                    resolve(out);
                }).catch((err: Object) => {
                    if (!done) {
                        done = true;
                        clearTimeout(timer);
                        resolve([]);
                    }
                });
            }
            catch (err) {
                if (!done) {
                    done = true;
                    clearTimeout(timer);
                    resolve([]);
                }
            }
        });
    }
    private async openTls(host: string, port: number, skipValidation: boolean): Promise<void> {
        const tls: socket.TLSSocket = socket.constructTLSSocketInstance();
        this.tls = tls;
        // TLSSocket 文档要求：message/close 等事件必须在 bind 成功之后再订阅，否则可能收不到数据。
        try {
            const localAddress: string = addressFamily(host) === 2 ? '::' : '0.0.0.0';
            await tls.bind({ address: localAddress, port: 0, family: addressFamily(host) });
        }
        catch (err) {
            // 部分设备无需显式 bind，忽略该错误后继续尝试 connect
            hilog.warn(0x0000, 'MuYuMail', 'tls bind failed: %{public}s', errorMessage(err));
        }
        tls.on('message', (info: socket.SocketMessageInfo) => {
            if (this.tls !== tls) {
                return;
            }
            this.dataHandler(new Uint8Array(info.message));
        });
        tls.on('error', (err: BusinessError) => {
            if (this.tls !== tls) {
                return;
            }
            hilog.error(0x0000, 'MuYuMail', 'tls error %{public}d %{public}s', err.code, err.message);
            this.errorHandler(new Error('TLS 连接错误：' + errorMessage(err)));
        });
        tls.on('close', () => {
            if (this.tls !== tls) {
                return;
            }
            if (this.isOpen) {
                this.closeHandler();
            }
        });
        const options: socket.TLSConnectOptions = {
            address: { address: host, port: port, family: addressFamily(host) },
            secureOptions: {
                protocols: [socket.Protocol.TLSv12, socket.Protocol.TLSv13],
                useRemoteCipherPrefer: true
            },
            timeout: 20000
        };
        if (skipValidation) {
            // IP 回退时无法用域名做 SNI/主机名校验，跳过服务端证书校验以保证可连接
            options.skipRemoteValidation = true;
        }
        await tls.connect(options);
    }
    private async openTcp(host: string, port: number): Promise<void> {
        const tcp: socket.TCPSocket = socket.constructTCPSocketInstance();
        this.tcp = tcp;
        try {
            const localAddress: string = addressFamily(host) === 2 ? '::' : '0.0.0.0';
            await tcp.bind({ address: localAddress, port: 0, family: addressFamily(host) });
        }
        catch (err) {
            // 忽略，继续尝试 connect
        }
        tcp.on('message', (info: socket.SocketMessageInfo) => {
            if (this.tcp !== tcp) {
                return;
            }
            this.dataHandler(new Uint8Array(info.message));
        });
        tcp.on('error', (err: BusinessError) => {
            if (this.tcp !== tcp) {
                return;
            }
            this.errorHandler(new Error('网络连接错误：' + errorMessage(err)));
        });
        tcp.on('close', () => {
            if (this.tcp !== tcp) {
                return;
            }
            if (this.isOpen) {
                this.closeHandler();
            }
        });
        const options: socket.TCPConnectOptions = {
            address: { address: host, port: port, family: addressFamily(host) },
            timeout: 20000
        };
        await tcp.connect(options);
    }
    /**
     * 在已建立的明文 TCP 连接上执行 STARTTLS 升级。
     * 升级后原 TCPSocket 对象由 TLSSocket 接管，不再单独 close。
     */
    async startTls(host: string, port: number): Promise<void> {
        const tcp: socket.TCPSocket | undefined = this.tcp;
        if (tcp === undefined) {
            throw new Error('当前连接不支持 STARTTLS');
        }
        this.tcp = undefined;
        let tls: socket.TLSSocket;
        try {
            tls = socket.constructTLSSocketInstance(tcp);
        }
        catch (err) {
            throw new Error('初始化 TLS 失败：' + errorMessage(err));
        }
        this.tls = tls;
        tls.on('message', (info: socket.SocketMessageInfo) => {
            if (this.tls !== tls) {
                return;
            }
            this.dataHandler(new Uint8Array(info.message));
        });
        tls.on('error', (err: BusinessError) => {
            if (this.tls !== tls) {
                return;
            }
            hilog.error(0x0000, 'MuYuMail', 'tls error %{public}d %{public}s', err.code, err.message);
            this.errorHandler(new Error('TLS 连接错误：' + errorMessage(err)));
        });
        tls.on('close', () => {
            if (this.tls !== tls) {
                return;
            }
            if (this.isOpen) {
                this.closeHandler();
            }
        });
        const options: socket.TLSConnectOptions = {
            address: { address: host, port: port, family: addressFamily(host) },
            secureOptions: {
                protocols: [socket.Protocol.TLSv12, socket.Protocol.TLSv13],
                useRemoteCipherPrefer: true
            },
            timeout: 20000
        };
        await tls.connect(options);
    }
    async sendText(text: string): Promise<void> {
        try {
            if (this.tls !== undefined) {
                await this.tls.send(text);
                return;
            }
            if (this.tcp !== undefined) {
                await this.tcp.send({ data: text });
                return;
            }
        }
        catch (err) {
            throw new Error('发送数据失败：' + errorMessage(err));
        }
        throw new Error('连接尚未建立');
    }
    close(): void {
        if (!this.isOpen && this.tls === undefined && this.tcp === undefined) {
            return;
        }
        this.closeInternal();
    }
    private closeInternal(): void {
        this.isOpen = false;
        const tls: socket.TLSSocket | undefined = this.tls;
        this.tls = undefined;
        if (tls !== undefined) {
            tls.close().catch((err: BusinessError) => {
                // 关闭失败无需处理
            });
        }
        const tcp: socket.TCPSocket | undefined = this.tcp;
        this.tcp = undefined;
        if (tcp !== undefined) {
            tcp.close().catch((err: BusinessError) => {
                // 关闭失败无需处理
            });
        }
    }
}
