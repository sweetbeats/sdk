export type ReadyTarget = {
    readonly isReady: () => boolean;
    readonly onFirstReady: (callback: () => void) => () => void;
};
export declare const whenReady: (target: ReadyTarget) => Promise<void> | undefined;
export declare const upsertRows: <Row>(collection: {
    readonly isReady: () => boolean;
    readonly utils: {
        readonly writeBatch: (work: () => void) => void;
        readonly writeUpsert: (row: Row) => void;
    };
}, rows: readonly Row[]) => void;
