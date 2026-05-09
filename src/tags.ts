export interface LampGroupTags {
    isAny(key: string, value?: string): boolean;
    isAll(key: string, value?: string): boolean;
    get(): Record<string, string[]>;
}