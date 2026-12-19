export declare const AUX_KEY_PERMISSION: {
    readonly storage: {
        readonly station: readonly ["view"];
    };
    readonly health: {
        readonly station: readonly ["view"];
        readonly reports: readonly ["view"];
    };
    readonly usage: {
        readonly station: readonly ["view"];
    };
    readonly listening: {
        readonly reports: readonly ["view"];
    };
    readonly billedStorage: {
        readonly reports: readonly ["view"];
    };
    readonly audience: {
        readonly station: readonly ["view"];
    };
    readonly plan: null;
    readonly import: {
        readonly library: readonly ["upload"];
        readonly schedule: readonly ["edit"];
        readonly show: readonly ["create"];
    };
    readonly listeners: {
        readonly listeners: readonly ["view-live"];
    };
};
