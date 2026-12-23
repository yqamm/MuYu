/** 把 JSON.parse 出来的 Record 字段安全读成基础类型 */
export function jStr(obj: Record<string, Object>, key: string, fallback: string = ''): string {
    const value: Object = obj[key];
    if (typeof value === 'string') {
        return value as string;
    }
    return fallback;
}
export function jNum(obj: Record<string, Object>, key: string, fallback: number = 0): number {
    const value: Object = obj[key];
    if (typeof value === 'number') {
        return value as number;
    }
    if (typeof value === 'string') {
        const n: number = Number(value as string);
        if (!Number.isNaN(n)) {
            return n;
        }
    }
    return fallback;
}
export function jBool(obj: Record<string, Object>, key: string, fallback: boolean = false): boolean {
    const value: Object = obj[key];
    if (typeof value === 'boolean') {
        return value as boolean;
    }
    if (typeof value === 'number') {
        return (value as number) !== 0;
    }
    return fallback;
}
export function jArr(obj: Record<string, Object>, key: string): Array<Object> {
    const value: Object = obj[key];
    if (Array.isArray(value)) {
        return value as Array<Object>;
    }
    return [];
}
export function jObj(obj: Record<string, Object>, key: string): Record<string, Object> {
    const value: Object = obj[key];
    if (value !== null && value !== undefined && typeof value === 'object' && !Array.isArray(value)) {
        return value as Record<string, Object>;
    }
    return {};
}
/** 把任意异常收敛成可展示的文案 */
export function errorMessage(err: Object): string {
    if (err instanceof Error) {
        const message: string = (err as Error).message;
        if (message.length > 0) {
            return message;
        }
    }
    if (err instanceof Error) {
        return (err as Error).name;
    }
    const text: string = String(err);
    return text.length > 0 ? text : '未知错误';
}
