/**
 * 简易字节队列：把 socket 分片数据拼起来，供 IMAP / SMTP 解析响应使用。
 */
export class ByteQueue {
    private data: Uint8Array = new Uint8Array(0);
    append(chunk: Uint8Array): void {
        if (chunk.length === 0) {
            return;
        }
        const merged: Uint8Array = new Uint8Array(this.data.length + chunk.length);
        merged.set(this.data, 0);
        merged.set(chunk, this.data.length);
        this.data = merged;
    }
    size(): number {
        return this.data.length;
    }
    clear(): void {
        this.data = new Uint8Array(0);
    }
    raw(): Uint8Array {
        return this.data;
    }
    consume(n: number): void {
        if (n <= 0) {
            return;
        }
        if (n >= this.data.length) {
            this.data = new Uint8Array(0);
            return;
        }
        this.data = this.data.slice(n);
    }
    slice(start: number, end: number = -1): Uint8Array {
        if (end < 0) {
            return this.data.slice(start);
        }
        return this.data.slice(start, end);
    }
}
export function findCrlfIn(data: Uint8Array, from: number): number {
    for (let i = from; i + 1 < data.length; i++) {
        if (data[i] === 0x0D && data[i + 1] === 0x0A) {
            return i;
        }
    }
    return -1;
}
