import { base64Decode, decodeCharset, decodeRfc2047, htmlToText, latin1Decode, makeSnippet, quotedPrintableDecode } from "@normalized:N&&&entry/src/main/ets/common/MailCodec&";
import { parseMailDate } from "@normalized:N&&&entry/src/main/ets/common/MailFormat&";
import { MailAddress, MailAttachment } from "@normalized:N&&&entry/src/main/ets/model/MailModels&";
export class HeaderSummary {
    subject: string = '';
    fromName: string = '';
    fromAddress: string = '';
    toLine: string = '';
    ccLine: string = '';
    replyTo: string = '';
    dateMs: number = 0;
    messageId: string = '';
}
export class BodyData {
    textBody: string = '';
    htmlBody: string = '';
    preview: string = '';
    attachments: Array<MailAttachment> = [];
    hasAttachment: boolean = false;
}
class HeaderSplit {
    headerEnd: number = 0;
    bodyStart: number = 0;
}
function findHeaderBody(bytes: Uint8Array): HeaderSplit {
    const out: HeaderSplit = new HeaderSplit();
    for (let i = 0; i + 1 < bytes.length; i++) {
        if (bytes[i] === 0x0D && bytes[i + 1] === 0x0A) {
            if (i + 3 < bytes.length && bytes[i + 2] === 0x0D && bytes[i + 3] === 0x0A) {
                out.headerEnd = i;
                out.bodyStart = i + 4;
                return out;
            }
        }
        else if (bytes[i] === 0x0A) {
            if (bytes[i + 1] === 0x0A) {
                out.headerEnd = i;
                out.bodyStart = i + 2;
                return out;
            }
            if (i + 2 < bytes.length && bytes[i + 1] === 0x0D && bytes[i + 2] === 0x0A) {
                out.headerEnd = i;
                out.bodyStart = i + 3;
                return out;
            }
        }
    }
    out.headerEnd = bytes.length;
    out.bodyStart = bytes.length;
    return out;
}
function parseHeaders(text: string): Map<string, string> {
    const map: Map<string, string> = new Map();
    const normalized: string = text.split('\r\n').join('\n').split('\r').join('\n');
    const rawLines: Array<string> = normalized.split('\n');
    const unfolded: Array<string> = [];
    let current: string = '';
    for (let i = 0; i < rawLines.length; i++) {
        const line: string = rawLines[i];
        if (line.length === 0) {
            continue;
        }
        const first: string = line.charAt(0);
        if (first === ' ' || first === '\t') {
            if (current.length > 0) {
                current += ' ' + line.trim();
            }
        }
        else {
            if (current.length > 0) {
                unfolded.push(current);
            }
            current = line;
        }
    }
    if (current.length > 0) {
        unfolded.push(current);
    }
    for (const entry of unfolded) {
        const colon: number = entry.indexOf(':');
        if (colon <= 0) {
            continue;
        }
        const key: string = entry.substring(0, colon).trim().toLowerCase();
        const value: string = entry.substring(colon + 1).trim();
        const existing: string | undefined = map.get(key);
        if (existing !== undefined) {
            map.set(key, existing + ', ' + value);
        }
        else {
            map.set(key, value);
        }
    }
    return map;
}
function splitHeaderValue(value: string): Array<string> {
    const parts: Array<string> = [];
    let cur: string = '';
    let inQuote: boolean = false;
    let escaped: boolean = false;
    for (let i = 0; i < value.length; i++) {
        const c: string = value.charAt(i);
        if (escaped) {
            cur += c;
            escaped = false;
            continue;
        }
        if (c === '\\') {
            cur += c;
            escaped = true;
            continue;
        }
        if (c === '"') {
            inQuote = !inQuote;
            cur += c;
            continue;
        }
        if (c === ';' && !inQuote) {
            parts.push(cur);
            cur = '';
            continue;
        }
        cur += c;
    }
    parts.push(cur);
    return parts;
}
function unquoteValue(val: string): string {
    let value: string = val.trim();
    if (value.length >= 2 && value.startsWith('"') && value.endsWith('"')) {
        value = value.substring(1, value.length - 1);
    }
    return value.split('\\"').join('"').split('\\\\').join('\\');
}
function parseHeaderParams(parts: Array<string>): Map<string, string> {
    const params: Map<string, string> = new Map();
    for (let i = 1; i < parts.length; i++) {
        const p: string = parts[i].trim();
        const eq: number = p.indexOf('=');
        if (eq <= 0) {
            continue;
        }
        const key: string = p.substring(0, eq).trim().toLowerCase();
        const val: string = unquoteValue(p.substring(eq + 1));
        params.set(key, val);
    }
    return params;
}
function splitMultipart(body: Uint8Array, boundary: string): Array<Uint8Array> {
    const parts: Array<Uint8Array> = [];
    const delim: string = '--' + boundary;
    const closing: string = delim + '--';
    let pos: number = 0;
    let partStart: number = -1;
    while (pos < body.length) {
        let lineEnd: number = pos;
        while (lineEnd < body.length && body[lineEnd] !== 0x0A) {
            lineEnd++;
        }
        let contentEnd: number = lineEnd;
        if (contentEnd > pos && body[contentEnd - 1] === 0x0D) {
            contentEnd--;
        }
        const lineText: string = latin1Decode(body, pos, contentEnd).trim();
        if (lineText === delim || lineText === closing) {
            if (partStart >= 0) {
                let end: number = pos;
                if (end > partStart && body[end - 1] === 0x0A) {
                    end--;
                }
                if (end > partStart && body[end - 1] === 0x0D) {
                    end--;
                }
                parts.push(body.slice(partStart, end));
            }
            if (lineText === closing) {
                break;
            }
            partStart = lineEnd < body.length ? lineEnd + 1 : body.length;
        }
        if (lineEnd >= body.length) {
            break;
        }
        pos = lineEnd + 1;
    }
    return parts;
}
function decodeTransfer(body: Uint8Array, cte: string): Uint8Array {
    if (cte === 'base64') {
        const text: string = latin1Decode(body, 0, body.length);
        return base64Decode(text);
    }
    if (cte === 'quoted-printable') {
        return quotedPrintableDecode(body, 0, body.length);
    }
    return body;
}
function defaultAttachmentName(mime: string): string {
    if (mime.startsWith('image/')) {
        return '图片';
    }
    if (mime === 'application/pdf') {
        return '文档.pdf';
    }
    return '未命名附件';
}
class EntityCollector {
    textBody: string = '';
    htmlBody: string = '';
    attachments: Array<MailAttachment> = [];
}
function parseEntity(bytes: Uint8Array, collector: EntityCollector, depth: number): void {
    const split: HeaderSplit = findHeaderBody(bytes);
    const headText: string = decodeCharset(bytes.slice(0, split.headerEnd), 'utf-8');
    const headers: Map<string, string> = parseHeaders(headText);
    const body: Uint8Array = bytes.slice(split.bodyStart, bytes.length);
    const ctRaw: string = headers.get('content-type') ?? 'text/plain';
    const ctParts: Array<string> = splitHeaderValue(ctRaw);
    const mime: string = ctParts.length > 0 ? ctParts[0].trim().toLowerCase() : 'text/plain';
    const ctParams: Map<string, string> = parseHeaderParams(ctParts);
    const dispRaw: string = headers.get('content-disposition') ?? '';
    const dispParts: Array<string> = splitHeaderValue(dispRaw);
    const disposition: string = dispParts.length > 0 ? dispParts[0].trim().toLowerCase() : '';
    const dispParams: Map<string, string> = parseHeaderParams(dispParts);
    const cte: string = (headers.get('content-transfer-encoding') ?? '').trim().toLowerCase();
    const charset: string = (ctParams.get('charset') ?? 'utf-8').trim();
    const fileRaw: string = dispParams.get('filename') ?? ctParams.get('name') ?? '';
    const fileName: string = decodeRfc2047(fileRaw).trim();
    const contentId: string = (headers.get('content-id') ?? '').split('<').join('').split('>').join('').trim();
    if (mime.startsWith('multipart/') && depth < 8) {
        const boundary: string = ctParams.get('boundary') ?? '';
        if (boundary.length > 0) {
            const parts: Array<Uint8Array> = splitMultipart(body, boundary);
            if (parts.length > 0) {
                for (const part of parts) {
                    parseEntity(part, collector, depth + 1);
                }
                return;
            }
        }
    }
    if (mime === 'application/pgp-signature' || mime === 'application/pkcs7-signature' ||
        mime === 'application/x-pkcs7-signature') {
        return;
    }
    const decoded: Uint8Array = decodeTransfer(body, cte);
    const declaredAttachment: boolean = disposition === 'attachment' || fileName.length > 0;
    const nonText: boolean = !mime.startsWith('text/') && !mime.startsWith('multipart/');
    if (declaredAttachment || nonText) {
        const att: MailAttachment = new MailAttachment(fileName.length > 0 ? fileName : defaultAttachmentName(mime), mime, decoded.length);
        att.cid = contentId;
        att.inline = disposition === 'inline' || contentId.length > 0;
        collector.attachments.push(att);
        return;
    }
    if (mime === 'text/html') {
        if (collector.htmlBody.length === 0) {
            collector.htmlBody = decodeCharset(decoded, charset);
        }
        return;
    }
    if (collector.textBody.length === 0) {
        collector.textBody = decodeCharset(decoded, charset);
    }
}
function splitAddressItems(value: string): Array<string> {
    const items: Array<string> = [];
    let cur: string = '';
    let inQuote: boolean = false;
    let angle: number = 0;
    for (let i = 0; i < value.length; i++) {
        const c: string = value.charAt(i);
        if (c === '"') {
            inQuote = !inQuote;
            cur += c;
            continue;
        }
        if (!inQuote) {
            if (c === '<') {
                angle++;
            }
            else if (c === '>' && angle > 0) {
                angle--;
            }
            else if ((c === ',' || c === ';') && angle === 0) {
                items.push(cur);
                cur = '';
                continue;
            }
        }
        cur += c;
    }
    items.push(cur);
    return items;
}
export function parseAddressList(value: string): Array<MailAddress> {
    const result: Array<MailAddress> = [];
    if (value.trim().length === 0) {
        return result;
    }
    const items: Array<string> = splitAddressItems(value);
    for (const rawItem of items) {
        const item: string = rawItem.trim();
        if (item.length === 0) {
            continue;
        }
        let name: string = '';
        let email: string = '';
        const lt: number = item.lastIndexOf('<');
        const gt: number = item.lastIndexOf('>');
        if (lt >= 0 && gt > lt) {
            name = item.substring(0, lt).trim();
            email = item.substring(lt + 1, gt).trim();
        }
        else {
            email = item;
        }
        if (name.length >= 2 && name.startsWith('"') && name.endsWith('"')) {
            name = name.substring(1, name.length - 1);
        }
        name = decodeRfc2047(name).trim();
        email = email.split('<').join('').split('>').join('').trim();
        if (email.length > 0) {
            result.push(new MailAddress(name, email));
        }
    }
    return result;
}
export function formatAddressList(list: Array<MailAddress>): string {
    const parts: Array<string> = [];
    for (const addr of list) {
        parts.push(addr.name.length > 0 ? addr.name + ' <' + addr.address + '>' : addr.address);
    }
    return parts.join(', ');
}
export function parseHeaderSummary(rawHeaderBytes: Uint8Array): HeaderSummary {
    const text: string = decodeCharset(rawHeaderBytes, 'utf-8');
    const headers: Map<string, string> = parseHeaders(text);
    const summary: HeaderSummary = new HeaderSummary();
    summary.subject = decodeRfc2047(headers.get('subject') ?? '').trim();
    const fromList: Array<MailAddress> = parseAddressList(headers.get('from') ?? '');
    if (fromList.length > 0) {
        summary.fromName = fromList[0].name;
        summary.fromAddress = fromList[0].address;
    }
    summary.toLine = formatAddressList(parseAddressList(headers.get('to') ?? ''));
    summary.ccLine = formatAddressList(parseAddressList(headers.get('cc') ?? ''));
    const replyList: Array<MailAddress> = parseAddressList(headers.get('reply-to') ?? '');
    summary.replyTo = formatAddressList(replyList);
    summary.dateMs = parseMailDate(headers.get('date') ?? '');
    summary.messageId = (headers.get('message-id') ?? '').trim();
    return summary;
}
export function parseMessageBody(rawMessageBytes: Uint8Array): BodyData {
    const collector: EntityCollector = new EntityCollector();
    parseEntity(rawMessageBytes, collector, 0);
    const out: BodyData = new BodyData();
    out.textBody = collector.textBody;
    out.htmlBody = collector.htmlBody;
    out.attachments = collector.attachments;
    if (out.textBody.trim().length === 0 && out.htmlBody.length > 0) {
        out.textBody = htmlToText(out.htmlBody);
    }
    out.preview = makeSnippet(out.textBody.length > 0 ? out.textBody : htmlToText(out.htmlBody), 140);
    let hasAtt: boolean = false;
    for (const att of out.attachments) {
        if (!att.inline) {
            hasAtt = true;
            break;
        }
    }
    out.hasAttachment = hasAtt;
    return out;
}
