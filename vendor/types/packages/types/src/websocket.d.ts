export type SendableClose = {
    readonly code: number;
    readonly reason: string;
};
export declare const sendableClose: (code: number, reason: string) => SendableClose;
