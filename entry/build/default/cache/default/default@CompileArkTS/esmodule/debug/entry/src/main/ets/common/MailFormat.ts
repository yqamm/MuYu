/** 邮箱界面用到的时间、大小、头像等展示格式 */
function pad2(n: number): string {
    return n < 10 ? '0' + n : '' + n;
}
function isSameDay(a: Date, b: Date): boolean {
    return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}
/** 列表时间：今天 HH:mm，昨天「昨天」，今年 MM-dd，更早 yyyy-MM-dd */
export function formatListTime(ms: number): string {
    if (ms <= 0) {
        return '';
    }
    const now: Date = new Date();
    const d: Date = new Date(ms);
    if (isSameDay(now, d)) {
        return pad2(d.getHours()) + ':' + pad2(d.getMinutes());
    }
    const yesterday: Date = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
    if (isSameDay(yesterday, d)) {
        return '昨天';
    }
    if (d.getFullYear() === now.getFullYear()) {
        return pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
    }
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
}
/** 详情时间：yyyy-MM-dd HH:mm */
export function formatFullTime(ms: number): string {
    if (ms <= 0) {
        return '';
    }
    const d: Date = new Date(ms);
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + ' ' +
        pad2(d.getHours()) + ':' + pad2(d.getMinutes());
}
/** 附件大小 */
export function formatFileSize(bytes: number): string {
    if (bytes < 1024) {
        return bytes + ' B';
    }
    if (bytes < 1024 * 1024) {
        return (bytes / 1024).toFixed(1) + ' KB';
    }
    return (bytes / 1024 / 1024).toFixed(2) + ' MB';
}
const MONTHS: Array<string> = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const WEEKDAYS: Array<string> = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTH_NAMES: Array<string> = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
/** 解析 RFC 2822 日期（如 "Tue, 22 Dec 2026 18:45:32 +0800"），失败返回 0 */
export function parseMailDate(value: string): number {
    const trimmed: string = value.trim();
    if (trimmed.length === 0) {
        return 0;
    }
    const re: RegExp = /(\d{1,2})\s+([A-Za-z]{3})\s+(\d{2,4})\s+(\d{1,2}):(\d{2})(?::(\d{2}))?\s*([+-]\d{4})?/;
    const m: RegExpExecArray | null = re.exec(trimmed);
    if (m !== null) {
        const day: number = Number.parseInt(m[1], 10);
        const mon: number = MONTHS.indexOf(m[2].toLowerCase());
        let year: number = Number.parseInt(m[3], 10);
        if (year < 50) {
            year += 2000;
        }
        else if (year < 100) {
            year += 1900;
        }
        const hour: number = Number.parseInt(m[4], 10);
        const minute: number = Number.parseInt(m[5], 10);
        const second: number = m[6] !== undefined ? Number.parseInt(m[6], 10) : 0;
        let offsetMin: number = 0;
        if (m[7] !== undefined) {
            const tz: string = m[7];
            const sign: number = tz.charAt(0) === '-' ? -1 : 1;
            const hh: number = Number.parseInt(tz.substring(1, 3), 10);
            const mm: number = Number.parseInt(tz.substring(3, 5), 10);
            offsetMin = sign * (hh * 60 + mm);
        }
        if (mon >= 0 && !Number.isNaN(day) && !Number.isNaN(hour) && !Number.isNaN(minute)) {
            return Date.UTC(year, mon, day, hour, minute, second) - offsetMin * 60000;
        }
    }
    const fallback: number = Date.parse(trimmed);
    return Number.isNaN(fallback) ? 0 : fallback;
}
/** 解析 IMAP INTERNALDATE（如 "22-Dec-2026 18:45:32 +0800"） */
export function parseInternalDate(value: string): number {
    const m: RegExpExecArray | null = /(\d{1,2})-([A-Za-z]{3})-(\d{4})\s+(\d{1,2}):(\d{2}):(\d{2})\s*([+-]\d{4})?/.exec(value);
    if (m === null) {
        return 0;
    }
    const day: number = Number.parseInt(m[1], 10);
    const mon: number = MONTHS.indexOf(m[2].toLowerCase());
    const year: number = Number.parseInt(m[3], 10);
    const hour: number = Number.parseInt(m[4], 10);
    const minute: number = Number.parseInt(m[5], 10);
    const second: number = Number.parseInt(m[6], 10);
    let offsetMin: number = 0;
    if (m[7] !== undefined) {
        const tz: string = m[7];
        const sign: number = tz.charAt(0) === '-' ? -1 : 1;
        offsetMin = sign * (Number.parseInt(tz.substring(1, 3), 10) * 60 + Number.parseInt(tz.substring(3, 5), 10));
    }
    if (mon < 0) {
        return 0;
    }
    return Date.UTC(year, mon, day, hour, minute, second) - offsetMin * 60000;
}
/** 生成发信用的 RFC 2822 Date 头 */
export function formatRfc2822Date(ms: number): string {
    const d: Date = new Date(ms);
    const offsetMin: number = -d.getTimezoneOffset();
    const sign: string = offsetMin >= 0 ? '+' : '-';
    const abs: number = Math.abs(offsetMin);
    const tz: string = sign + pad2(Math.floor(abs / 60)) + pad2(abs % 60);
    return WEEKDAYS[d.getDay()] + ', ' + d.getDate() + ' ' + MONTH_NAMES[d.getMonth()] + ' ' +
        d.getFullYear() + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + ':' + pad2(d.getSeconds()) + ' ' + tz;
}
const AVATAR_TONES: Array<string> = [
    '#3D7BF7', '#5B6CF0', '#2E9BC7', '#2FA98F', '#D98645', '#C56AA3', '#7A6BE0', '#3F8F7A'
];
/** 稳定映射到一组头像底色，避免每次渲染变色 */
export function toneColor(seed: string): string {
    let sum: number = 0;
    for (let i = 0; i < seed.length; i++) {
        sum = (sum * 31 + seed.charCodeAt(i)) % 99991;
    }
    if (seed.length === 0) {
        sum = 7;
    }
    return AVATAR_TONES[sum % AVATAR_TONES.length];
}
/** 头像文字：取显示名/邮箱首字符 */
export function initialOf(name: string, fallback: string = ''): string {
    const src: string = name.trim().length > 0 ? name.trim() : fallback.trim();
    if (src.length === 0) {
        return '@';
    }
    return src.charAt(0).toUpperCase();
}
/** 是否包含未读总数等数值的安全加法 */
export function clampCount(n: number): number {
    return n > 0 ? n : 0;
}
