import util from "@ohos:util";
const B64_CHARS: string = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
/** UTF-8 编码（手工实现，避免依赖 TextEncoder 的可选接口差异） */
export function utf8Encode(text: string): Uint8Array {
    const out: Array<number> = [];
    for (let i = 0; i < text.length; i++) {
        let code: number = text.charCodeAt(i);
        if (code >= 0xD800 && code <= 0xDBFF && i + 1 < text.length) {
            const low: number = text.charCodeAt(i + 1);
            if (low >= 0xDC00 && low <= 0xDFFF) {
                code = 0x10000 + ((code - 0xD800) << 10) + (low - 0xDC00);
                i++;
            }
        }
        if (code < 0x80) {
            out.push(code);
        }
        else if (code < 0x800) {
            out.push(0xC0 | (code >> 6));
            out.push(0x80 | (code & 0x3F));
        }
        else if (code < 0x10000) {
            out.push(0xE0 | (code >> 12));
            out.push(0x80 | ((code >> 6) & 0x3F));
            out.push(0x80 | (code & 0x3F));
        }
        else {
            out.push(0xF0 | (code >> 18));
            out.push(0x80 | ((code >> 12) & 0x3F));
            out.push(0x80 | ((code >> 6) & 0x3F));
            out.push(0x80 | (code & 0x3F));
        }
    }
    return new Uint8Array(out);
}
/** UTF-8 解码（容错处理非法序列） */
export function utf8Decode(bytes: Uint8Array): string {
    const chars: Array<string> = [];
    let i = 0;
    while (i < bytes.length) {
        const b0: number = bytes[i];
        if (b0 < 0x80) {
            chars.push(String.fromCharCode(b0));
            i++;
        }
        else if ((b0 & 0xE0) === 0xC0 && i + 1 < bytes.length) {
            const code: number = ((b0 & 0x1F) << 6) | (bytes[i + 1] & 0x3F);
            chars.push(String.fromCharCode(code));
            i += 2;
        }
        else if ((b0 & 0xF0) === 0xE0 && i + 2 < bytes.length) {
            const code: number = ((b0 & 0x0F) << 12) | ((bytes[i + 1] & 0x3F) << 6) | (bytes[i + 2] & 0x3F);
            chars.push(String.fromCharCode(code));
            i += 3;
        }
        else if ((b0 & 0xF8) === 0xF0 && i + 3 < bytes.length) {
            let code: number = ((b0 & 0x07) << 18) | ((bytes[i + 1] & 0x3F) << 12) |
                ((bytes[i + 2] & 0x3F) << 6) | (bytes[i + 3] & 0x3F);
            if (code > 0xFFFF) {
                code -= 0x10000;
                chars.push(String.fromCharCode(0xD800 + (code >> 10)));
                chars.push(String.fromCharCode(0xDC00 + (code & 0x3FF)));
            }
            else {
                chars.push(String.fromCharCode(code));
            }
            i += 4;
        }
        else {
            chars.push('\uFFFD');
            i++;
        }
    }
    return chars.join('');
}
/** 把字节按 latin1 映射成字符串（每个字节对应一个 UTF-16 码元，用于文本级 MIME 解析） */
export function latin1Decode(bytes: Uint8Array, start: number = 0, end: number = -1): string {
    const last: number = end < 0 ? bytes.length : end;
    const chars: Array<string> = [];
    for (let i = start; i < last; i++) {
        chars.push(String.fromCharCode(bytes[i]));
    }
    return chars.join('');
}
export function latin1Encode(text: string): Uint8Array {
    const out: Uint8Array = new Uint8Array(text.length);
    for (let i = 0; i < text.length; i++) {
        out[i] = text.charCodeAt(i) & 0xFF;
    }
    return out;
}
export function base64Encode(bytes: Uint8Array): string {
    const out: Array<string> = [];
    for (let i = 0; i < bytes.length; i += 3) {
        const b0: number = bytes[i];
        const has1: boolean = i + 1 < bytes.length;
        const has2: boolean = i + 2 < bytes.length;
        const b1: number = has1 ? bytes[i + 1] : 0;
        const b2: number = has2 ? bytes[i + 2] : 0;
        out.push(B64_CHARS.charAt(b0 >> 2));
        out.push(B64_CHARS.charAt(((b0 & 3) << 4) | (b1 >> 4)));
        out.push(has1 ? B64_CHARS.charAt(((b1 & 15) << 2) | (b2 >> 6)) : '=');
        out.push(has2 ? B64_CHARS.charAt(b2 & 63) : '=');
    }
    return out.join('');
}
function buildBase64Lookup(): Int16Array {
    const lookup: Int16Array = new Int16Array(256);
    for (let i = 0; i < 256; i++) {
        lookup[i] = -1;
    }
    for (let i = 0; i < B64_CHARS.length; i++) {
        lookup[B64_CHARS.charCodeAt(i)] = i;
    }
    return lookup;
}
/** 容错 Base64 解码：忽略空白、非法字符与不完整尾部 */
export function base64Decode(text: string): Uint8Array {
    const lookup: Int16Array = buildBase64Lookup();
    const out: Array<number> = [];
    let acc: number = 0;
    let bits: number = 0;
    for (let i = 0; i < text.length; i++) {
        const c: number = text.charCodeAt(i) & 0xFF;
        const v: number = lookup[c];
        if (v < 0) {
            continue;
        }
        acc = (acc << 6) | v;
        bits += 6;
        if (bits >= 8) {
            bits -= 8;
            out.push((acc >> bits) & 0xFF);
            acc = acc & ((1 << bits) - 1);
        }
    }
    return new Uint8Array(out);
}
export function base64EncodeUtf8(text: string): string {
    return base64Encode(utf8Encode(text));
}
function hexValue(code: number): number {
    if (code >= 48 && code <= 57) {
        return code - 48;
    }
    if (code >= 65 && code <= 70) {
        return code - 55;
    }
    if (code >= 97 && code <= 102) {
        return code - 87;
    }
    return -1;
}
/** Quoted-Printable 解码（按字节处理，支持软换行） */
export function quotedPrintableDecode(bytes: Uint8Array, start: number = 0, end: number = -1): Uint8Array {
    const last: number = end < 0 ? bytes.length : end;
    const out: Array<number> = [];
    let i: number = start;
    while (i < last) {
        const b: number = bytes[i];
        if (b === 0x3D) {
            if (i + 1 < last) {
                const n: number = bytes[i + 1];
                if (n === 0x0D && i + 2 < last && bytes[i + 2] === 0x0A) {
                    i += 3;
                    continue;
                }
                if (n === 0x0A) {
                    i += 2;
                    continue;
                }
                if (i + 2 < last) {
                    const h1: number = hexValue(bytes[i + 1]);
                    const h2: number = hexValue(bytes[i + 2]);
                    if (h1 >= 0 && h2 >= 0) {
                        out.push(h1 * 16 + h2);
                        i += 3;
                        continue;
                    }
                }
            }
        }
        out.push(b);
        i++;
    }
    return new Uint8Array(out);
}
/** 按字符集把字节解码成字符串；不支持的字符集退回 UTF-8 */
export function decodeCharset(bytes: Uint8Array, charset: string): string {
    if (bytes.length === 0) {
        return '';
    }
    let cs: string = charset.trim().toLowerCase();
    if (cs.length === 0 || cs === 'us-ascii' || cs === 'ascii' || cs === 'ansi_x3.4-1968' || cs === 'iso-8859-1') {
        cs = 'utf-8';
    }
    if (cs === 'utf8') {
        cs = 'utf-8';
    }
    if (cs === 'gb2312' || cs === 'gbk' || cs === 'x-gbk' || cs === 'cp936') {
        cs = 'gbk';
    }
    try {
        const decoder: util.TextDecoder = util.TextDecoder.create(cs);
        const result: string = decoder.decodeToString(bytes);
        if (result !== undefined && result !== null && result.length > 0) {
            return result;
        }
        return utf8Decode(bytes);
    }
    catch (err) {
        return utf8Decode(bytes);
    }
}
/** 解码 RFC 2047 编码字（=?charset?B/Q?...?=） */
export function decodeRfc2047(input: string): string {
    let out: string = '';
    let i: number = 0;
    while (i < input.length) {
        const start: number = input.indexOf('=?', i);
        if (start < 0) {
            out += input.substring(i);
            break;
        }
        out += input.substring(i, start);
        const q1: number = input.indexOf('?', start + 2);
        const q2: number = q1 < 0 ? -1 : input.indexOf('?', q1 + 1);
        const end: number = q2 < 0 ? -1 : input.indexOf('?=', q2 + 1);
        if (q1 < 0 || q2 < 0 || end < 0) {
            out += input.substring(start);
            break;
        }
        const charset: string = input.substring(start + 2, q1);
        const enc: string = input.substring(q1 + 1, q2).toUpperCase();
        const data: string = input.substring(q2 + 1, end);
        let bytes: Uint8Array;
        if (enc === 'B') {
            bytes = base64Decode(data);
        }
        else {
            const qpText: string = data.split('_').join(' ');
            bytes = quotedPrintableDecode(utf8Encode(qpText));
        }
        out += decodeCharset(bytes, charset);
        i = end + 2;
        let j: number = i;
        while (j < input.length) {
            const c: string = input.charAt(j);
            if (c !== ' ' && c !== '\t' && c !== '\r' && c !== '\n') {
                break;
            }
            j++;
        }
        if (input.substring(j, j + 2) === '=?') {
            i = j;
        }
    }
    return out;
}
/** 对非 ASCII 头部文本做 RFC 2047 UTF-8 Base64 编码，长文本按字切分 */
export function encodeRfc2047(text: string): string {
    let ascii: boolean = true;
    for (let i = 0; i < text.length; i++) {
        if (text.charCodeAt(i) >= 0x80 || text.charAt(i) === '\r' || text.charAt(i) === '\n') {
            ascii = false;
            break;
        }
    }
    if (ascii) {
        return text;
    }
    const words: Array<string> = [];
    let chunk: string = '';
    let chunkBytes: number = 0;
    let i: number = 0;
    while (i < text.length) {
        let ch: string = text.charAt(i);
        if (ch === '\r' || ch === '\n') {
            i++;
            continue;
        }
        if (ch.charCodeAt(0) >= 0xD800 && ch.charCodeAt(0) <= 0xDBFF && i + 1 < text.length) {
            ch += text.charAt(i + 1);
            i += 2;
        }
        else {
            i++;
        }
        const size: number = utf8Encode(ch).length;
        if (chunkBytes + size > 45 && chunk.length > 0) {
            words.push('=?UTF-8?B?' + base64EncodeUtf8(chunk) + '?=');
            chunk = '';
            chunkBytes = 0;
        }
        chunk += ch;
        chunkBytes += size;
    }
    if (chunk.length > 0) {
        words.push('=?UTF-8?B?' + base64EncodeUtf8(chunk) + '?=');
    }
    return words.join('\r\n ');
}
/** 解码 HTML 实体 */
export function decodeHtmlEntities(input: string): string {
    let out: string = '';
    let i: number = 0;
    while (i < input.length) {
        const ch: string = input.charAt(i);
        if (ch === '&') {
            const semi: number = input.indexOf(';', i + 1);
            if (semi > i && semi - i <= 12) {
                const ent: string = input.substring(i + 1, semi);
                let rep: string = '';
                let found: boolean = true;
                if (ent === 'amp') {
                    rep = '&';
                }
                else if (ent === 'lt') {
                    rep = '<';
                }
                else if (ent === 'gt') {
                    rep = '>';
                }
                else if (ent === 'quot') {
                    rep = '"';
                }
                else if (ent === 'apos') {
                    rep = '\'';
                }
                else if (ent === 'nbsp') {
                    rep = ' ';
                }
                else if (ent === 'mdash') {
                    rep = '—';
                }
                else if (ent === 'ndash') {
                    rep = '–';
                }
                else if (ent === 'hellip') {
                    rep = '…';
                }
                else if (ent === 'copy') {
                    rep = '©';
                }
                else if (ent.length > 1 && ent.charAt(0) === '#') {
                    let code: number = 0;
                    if (ent.charAt(1) === 'x' || ent.charAt(1) === 'X') {
                        code = Number.parseInt(ent.substring(2), 16);
                    }
                    else {
                        code = Number.parseInt(ent.substring(1), 10);
                    }
                    if (!Number.isNaN(code) && code > 0) {
                        if (code > 0xFFFF) {
                            code -= 0x10000;
                            rep = String.fromCharCode(0xD800 + (code >> 10)) + String.fromCharCode(0xDC00 + (code & 0x3FF));
                        }
                        else {
                            rep = String.fromCharCode(code);
                        }
                    }
                    else {
                        found = false;
                    }
                }
                else {
                    found = false;
                }
                if (found) {
                    out += rep;
                    i = semi + 1;
                    continue;
                }
            }
        }
        out += ch;
        i++;
    }
    return out;
}
/** 把 HTML 正文转成可读纯文本（用于列表摘要与详情展示） */
export function htmlToText(html: string): string {
    if (html.length === 0) {
        return '';
    }
    let text: string = html.replace(/<script[\s\S]*?<\/script>/gi, ' ');
    text = text.replace(/<style[\s\S]*?<\/style>/gi, ' ');
    text = text.replace(/<head[\s\S]*?<\/head>/gi, ' ');
    text = text.replace(/<br\s*\/?>/gi, '\n');
    text = text.replace(/<\/p>/gi, '\n');
    text = text.replace(/<\/div>/gi, '\n');
    text = text.replace(/<\/tr>/gi, '\n');
    text = text.replace(/<li[\s>][^>]*>/gi, '\n• ');
    text = text.replace(/<\/li>/gi, '\n');
    text = text.replace(/<[^>]*>/g, ' ');
    text = decodeHtmlEntities(text);
    const lines: Array<string> = text.split(/\r?\n/);
    const kept: Array<string> = [];
    for (let i = 0; i < lines.length; i++) {
        const line: string = lines[i].replace(/[ \t\u00A0]+/g, ' ').trim();
        if (line.length > 0) {
            kept.push(line);
        }
    }
    return kept.join('\n');
}
/** 解码 IMAP 文件夹名使用的 modified UTF-7 */
export function decodeModifiedUtf7(input: string): string {
    let out: string = '';
    let i: number = 0;
    while (i < input.length) {
        const amp: number = input.indexOf('&', i);
        if (amp < 0) {
            out += input.substring(i);
            break;
        }
        out += input.substring(i, amp);
        const dash: number = input.indexOf('-', amp + 1);
        if (dash < 0) {
            out += input.substring(amp);
            break;
        }
        if (dash === amp + 1) {
            out += '&';
            i = dash + 1;
            continue;
        }
        let b64: string = input.substring(amp + 1, dash).split(',').join('/');
        while (b64.length % 4 !== 0) {
            b64 += '=';
        }
        const bytes: Uint8Array = base64Decode(b64);
        for (let j = 0; j + 1 < bytes.length; j += 2) {
            out += String.fromCharCode((bytes[j] << 8) | bytes[j + 1]);
        }
        i = dash + 1;
    }
    return out;
}
/** 生成列表摘要 */
export function makeSnippet(text: string, maxLength: number = 140): string {
    const flat: string = text.replace(/\s+/g, ' ').trim();
    if (flat.length <= maxLength) {
        return flat;
    }
    return flat.substring(0, maxLength) + '…';
}
