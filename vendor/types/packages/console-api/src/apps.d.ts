import { ExternalId, Secret, Timestamp, Url } from '../../types/src/index.js';
import { Schema } from 'effect';
import { HttpApiEndpoint, HttpApiGroup, HttpApiSchema } from 'effect/unstable/httpapi';
export declare const OAuthAppStatus: readonly ['pending', 'approved', 'suspended'];
export type OAuthAppStatus = (typeof OAuthAppStatus)[number];
export declare const OAuthRegistrantKind: readonly ['member', 'staff', 'platform', 'dynamic'];
export type OAuthRegistrantKind = (typeof OAuthRegistrantKind)[number];
export declare const oauthRegistrantSchema: Schema.Union<readonly [Schema.Struct<{
    readonly kind: Schema.Literal<"member">;
    readonly id: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
}>, Schema.Struct<{
    readonly kind: Schema.Literal<"staff">;
    readonly id: Schema.refine<ExternalId<"staff">, Schema.NonEmptyString>;
}>, Schema.Struct<{
    readonly kind: Schema.Literal<"platform">;
}>, Schema.Struct<{
    readonly kind: Schema.Literal<"dynamic">;
}>]>;
export type OAuthRegistrant = typeof oauthRegistrantSchema.Type;
export declare const oauthAppSchema: Schema.Struct<{
    readonly id: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
    readonly name: Schema.String;
    readonly redirectUris: Schema.$Array<Schema.refine<Url, Schema.String>>;
    readonly scopes: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
    readonly status: Schema.Literals<readonly ["pending", "approved", "suspended"]>;
    readonly registeredBy: Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"member">;
        readonly id: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"staff">;
        readonly id: Schema.refine<ExternalId<"staff">, Schema.NonEmptyString>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"platform">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"dynamic">;
    }>]>;
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
}>;
export interface OAuthApp extends Schema.Struct.Type<typeof oauthAppSchema.fields> {
}
export declare const oauthAppSecretSchema: Schema.Struct<{
    readonly app: Schema.Struct<{
        readonly id: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
        readonly name: Schema.String;
        readonly redirectUris: Schema.$Array<Schema.refine<Url, Schema.String>>;
        readonly scopes: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
        readonly status: Schema.Literals<readonly ["pending", "approved", "suspended"]>;
        readonly registeredBy: Schema.Union<readonly [Schema.Struct<{
            readonly kind: Schema.Literal<"member">;
            readonly id: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"staff">;
            readonly id: Schema.refine<ExternalId<"staff">, Schema.NonEmptyString>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"platform">;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"dynamic">;
        }>]>;
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    }>;
    readonly clientSecret: Schema.refine<Secret<"oauthClientSecret">, Schema.NonEmptyString>;
}>;
export declare const oauthAppRegisterInputSchema: Schema.Struct<{
    readonly name: Schema.NonEmptyString;
    readonly redirectUris: Schema.NonEmptyArray<Schema.String>;
    readonly scopes: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
}>;
export declare const installedAppSchema: Schema.Struct<{
    readonly consentId: Schema.refine<ExternalId<"oauthConsent">, Schema.NonEmptyString>;
    readonly clientId: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
    readonly name: Schema.String;
    readonly scopes: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
}>;
export interface InstalledApp extends Schema.Struct.Type<typeof installedAppSchema.fields> {
}
export declare const appsResource: {
    name: string;
    item: Schema.Struct<{
        readonly id: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
        readonly name: Schema.String;
        readonly redirectUris: Schema.$Array<Schema.refine<Url, Schema.String>>;
        readonly scopes: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
        readonly status: Schema.Literals<readonly ["pending", "approved", "suspended"]>;
        readonly registeredBy: Schema.Union<readonly [Schema.Struct<{
            readonly kind: Schema.Literal<"member">;
            readonly id: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"staff">;
            readonly id: Schema.refine<ExternalId<"staff">, Schema.NonEmptyString>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"platform">;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"dynamic">;
        }>]>;
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    }>;
    key: "id";
    sortable: readonly ["name", "status", "createdAt"];
    relations: {};
    fields: readonly ("createdAt" | "id" | "name" | "redirectUris" | "registeredBy" | "scopes" | "status")[];
    full: Schema.Struct<{
        readonly id: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
        readonly name: Schema.String;
        readonly redirectUris: Schema.$Array<Schema.refine<Url, Schema.String>>;
        readonly scopes: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
        readonly status: Schema.Literals<readonly ["pending", "approved", "suspended"]>;
        readonly registeredBy: Schema.Union<readonly [Schema.Struct<{
            readonly kind: Schema.Literal<"member">;
            readonly id: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"staff">;
            readonly id: Schema.refine<ExternalId<"staff">, Schema.NonEmptyString>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"platform">;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"dynamic">;
        }>]>;
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    }>;
    projected: Schema.Struct<{
        readonly id: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
    } & import("./list-resource.js").OptionalFields<{
        readonly name: Schema.String;
        readonly redirectUris: Schema.$Array<Schema.refine<Url, Schema.String>>;
        readonly scopes: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
        readonly status: Schema.Literals<readonly ["pending", "approved", "suspended"]>;
        readonly registeredBy: Schema.Union<readonly [Schema.Struct<{
            readonly kind: Schema.Literal<"member">;
            readonly id: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"staff">;
            readonly id: Schema.refine<ExternalId<"staff">, Schema.NonEmptyString>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"platform">;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"dynamic">;
        }>]>;
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    }> & import("./list-resource.js").RelationFields<{}>>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "name" | "status">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("createdAt" | "id" | "name" | "redirectUris" | "registeredBy" | "scopes" | "status")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly ["name", "status", "createdAt"];
        expandable: never[];
        selectable: readonly ("createdAt" | "id" | "name" | "redirectUris" | "registeredBy" | "scopes" | "status")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "name" | "status">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("createdAt" | "id" | "name" | "redirectUris" | "registeredBy" | "scopes" | "status")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
        } & import("./list-resource.js").OptionalFields<{
            readonly name: Schema.String;
            readonly redirectUris: Schema.$Array<Schema.refine<Url, Schema.String>>;
            readonly scopes: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
            readonly status: Schema.Literals<readonly ["pending", "approved", "suspended"]>;
            readonly registeredBy: Schema.Union<readonly [Schema.Struct<{
                readonly kind: Schema.Literal<"member">;
                readonly id: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"staff">;
                readonly id: Schema.refine<ExternalId<"staff">, Schema.NonEmptyString>;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"platform">;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"dynamic">;
            }>]>;
            readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        }> & import("./list-resource.js").RelationFields<{}>>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly ("createdAt" | "id" | "name" | "redirectUris" | "registeredBy" | "scopes" | "status")[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly id: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
            readonly name: Schema.String;
            readonly redirectUris: Schema.$Array<Schema.refine<Url, Schema.String>>;
            readonly scopes: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
            readonly status: Schema.Literals<readonly ["pending", "approved", "suspended"]>;
            readonly registeredBy: Schema.Union<readonly [Schema.Struct<{
                readonly kind: Schema.Literal<"member">;
                readonly id: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"staff">;
                readonly id: Schema.refine<ExternalId<"staff">, Schema.NonEmptyString>;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"platform">;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"dynamic">;
            }>]>;
            readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        }>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    }>]>;
};
export declare const installedAppsResource: {
    name: string;
    item: Schema.Struct<{
        readonly consentId: Schema.refine<ExternalId<"oauthConsent">, Schema.NonEmptyString>;
        readonly clientId: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
        readonly name: Schema.String;
        readonly scopes: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    }>;
    key: "consentId" | "id";
    sortable: readonly ["name", "createdAt"];
    relations: {
        readonly app: import("./list-resource.js").Relation<"clientId", Schema.Struct<{
            readonly id: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
            readonly name: Schema.String;
            readonly redirectUris: Schema.$Array<Schema.refine<Url, Schema.String>>;
            readonly scopes: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
            readonly status: Schema.Literals<readonly ["pending", "approved", "suspended"]>;
            readonly registeredBy: Schema.Union<readonly [Schema.Struct<{
                readonly kind: Schema.Literal<"member">;
                readonly id: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"staff">;
                readonly id: Schema.refine<ExternalId<"staff">, Schema.NonEmptyString>;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"platform">;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"dynamic">;
            }>]>;
            readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        }>>;
    };
    fields: readonly ("clientId" | "consentId" | "createdAt" | "name" | "scopes")[];
    full: Schema.Struct<{
        readonly consentId: Schema.refine<ExternalId<"oauthConsent">, Schema.NonEmptyString>;
        readonly clientId: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
        readonly name: Schema.String;
        readonly scopes: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        readonly app: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
            readonly id: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
            readonly name: Schema.String;
            readonly redirectUris: Schema.$Array<Schema.refine<Url, Schema.String>>;
            readonly scopes: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
            readonly status: Schema.Literals<readonly ["pending", "approved", "suspended"]>;
            readonly registeredBy: Schema.Union<readonly [Schema.Struct<{
                readonly kind: Schema.Literal<"member">;
                readonly id: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"staff">;
                readonly id: Schema.refine<ExternalId<"staff">, Schema.NonEmptyString>;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"platform">;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"dynamic">;
            }>]>;
            readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        }>>>;
    }>;
    projected: Schema.Struct<{
        readonly consentId: Schema.refine<ExternalId<"oauthConsent">, Schema.NonEmptyString>;
    } & import("./list-resource.js").OptionalFields<{
        readonly clientId: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
        readonly name: Schema.String;
        readonly scopes: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    }> & import("./list-resource.js").RelationFields<{
        readonly app: import("./list-resource.js").Relation<"clientId", Schema.Struct<{
            readonly id: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
            readonly name: Schema.String;
            readonly redirectUris: Schema.$Array<Schema.refine<Url, Schema.String>>;
            readonly scopes: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
            readonly status: Schema.Literals<readonly ["pending", "approved", "suspended"]>;
            readonly registeredBy: Schema.Union<readonly [Schema.Struct<{
                readonly kind: Schema.Literal<"member">;
                readonly id: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"staff">;
                readonly id: Schema.refine<ExternalId<"staff">, Schema.NonEmptyString>;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"platform">;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"dynamic">;
            }>]>;
            readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        }>>;
    }>>;
    listQuery: {
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "name">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly "app"[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("clientId" | "consentId" | "createdAt" | "name" | "scopes")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    extras: {
        sortable: readonly ["name", "createdAt"];
        expandable: "app"[];
        selectable: readonly ("clientId" | "consentId" | "createdAt" | "name" | "scopes")[];
    };
    query: {
        limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
        cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        q: Schema.optional<Schema.String>;
        sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "name">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        expand: Schema.optional<Schema.refine<readonly "app"[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
        fields: Schema.optional<Schema.refine<readonly ("clientId" | "consentId" | "createdAt" | "name" | "scopes")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    };
    success: Schema.Union<readonly [Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly consentId: Schema.refine<ExternalId<"oauthConsent">, Schema.NonEmptyString>;
        } & import("./list-resource.js").OptionalFields<{
            readonly clientId: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
            readonly name: Schema.String;
            readonly scopes: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
            readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        }> & import("./list-resource.js").RelationFields<{
            readonly app: import("./list-resource.js").Relation<"clientId", Schema.Struct<{
                readonly id: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
                readonly name: Schema.String;
                readonly redirectUris: Schema.$Array<Schema.refine<Url, Schema.String>>;
                readonly scopes: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
                readonly status: Schema.Literals<readonly ["pending", "approved", "suspended"]>;
                readonly registeredBy: Schema.Union<readonly [Schema.Struct<{
                    readonly kind: Schema.Literal<"member">;
                    readonly id: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
                }>, Schema.Struct<{
                    readonly kind: Schema.Literal<"staff">;
                    readonly id: Schema.refine<ExternalId<"staff">, Schema.NonEmptyString>;
                }>, Schema.Struct<{
                    readonly kind: Schema.Literal<"platform">;
                }>, Schema.Struct<{
                    readonly kind: Schema.Literal<"dynamic">;
                }>]>;
                readonly createdAt: Schema.refine<Timestamp, Schema.String>;
            }>>;
        }>>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
        readonly fields: Schema.$Array<Schema.Literals<readonly ("clientId" | "consentId" | "createdAt" | "name" | "scopes")[]>>;
    }>, Schema.Struct<{
        readonly items: Schema.$Array<Schema.Struct<{
            readonly consentId: Schema.refine<ExternalId<"oauthConsent">, Schema.NonEmptyString>;
            readonly clientId: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
            readonly name: Schema.String;
            readonly scopes: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
            readonly createdAt: Schema.refine<Timestamp, Schema.String>;
            readonly app: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
                readonly id: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
                readonly name: Schema.String;
                readonly redirectUris: Schema.$Array<Schema.refine<Url, Schema.String>>;
                readonly scopes: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
                readonly status: Schema.Literals<readonly ["pending", "approved", "suspended"]>;
                readonly registeredBy: Schema.Union<readonly [Schema.Struct<{
                    readonly kind: Schema.Literal<"member">;
                    readonly id: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
                }>, Schema.Struct<{
                    readonly kind: Schema.Literal<"staff">;
                    readonly id: Schema.refine<ExternalId<"staff">, Schema.NonEmptyString>;
                }>, Schema.Struct<{
                    readonly kind: Schema.Literal<"platform">;
                }>, Schema.Struct<{
                    readonly kind: Schema.Literal<"dynamic">;
                }>]>;
                readonly createdAt: Schema.refine<Timestamp, Schema.String>;
            }>>>;
        }>>;
        readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    }>]>;
};
export declare const consentClientSchema: Schema.Struct<{
    readonly id: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
    readonly name: Schema.String;
    readonly registeredByKind: Schema.Literals<readonly ["member", "staff", "platform", "dynamic"]>;
    readonly redirectHosts: Schema.$Array<Schema.String>;
}>;
export interface ConsentClient extends Schema.Struct.Type<typeof consentClientSchema.fields> {
}
export declare const appsGroup: HttpApiGroup.HttpApiGroup<"apps", HttpApiEndpoint.HttpApiEndpoint<"approve", "POST", "/apps/:appId/approve", Schema.toCodecStringTree<Schema.Struct<{
    appId: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
    readonly name: Schema.String;
    readonly redirectUris: Schema.$Array<Schema.refine<Url, Schema.String>>;
    readonly scopes: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
    readonly status: Schema.Literals<readonly ["pending", "approved", "suspended"]>;
    readonly registeredBy: Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"member">;
        readonly id: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"staff">;
        readonly id: Schema.refine<ExternalId<"staff">, Schema.NonEmptyString>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"platform">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"dynamic">;
    }>]>;
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").PlanLimitReached, {
    readonly _tag: "PlanLimitReached";
    readonly key: "archiveBytes" | "archiveRetentionDays" | "auditHorizonDays" | "developerApi" | "libraryBytes" | "listenerHours" | "seats" | "stations" | "whiteLabelEmbed";
    readonly bound: number;
    readonly used: number;
    readonly unit: "bytes" | "count" | "days" | "hours" | "switch";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"consentClient", "GET", "/apps/clients/:clientId", Schema.toCodecStringTree<Schema.Struct<{
    clientId: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
    readonly name: Schema.String;
    readonly registeredByKind: Schema.Literals<readonly ["member", "staff", "platform", "dynamic"]>;
    readonly redirectHosts: Schema.$Array<Schema.String>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"delete", "DELETE", "/apps/:appId", Schema.toCodecStringTree<Schema.Struct<{
    appId: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
}>>, never, never, never, Schema.toCodecJson<HttpApiSchema.NoContent>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"get", "GET", "/apps/:appId", Schema.toCodecStringTree<Schema.Struct<{
    appId: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
    readonly name: Schema.String;
    readonly redirectUris: Schema.$Array<Schema.refine<Url, Schema.String>>;
    readonly scopes: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
    readonly status: Schema.Literals<readonly ["pending", "approved", "suspended"]>;
    readonly registeredBy: Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"member">;
        readonly id: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"staff">;
        readonly id: Schema.refine<ExternalId<"staff">, Schema.NonEmptyString>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"platform">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"dynamic">;
    }>]>;
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"installed", "GET", "/apps/installed", never, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "name">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly "app"[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("clientId" | "consentId" | "createdAt" | "name" | "scopes")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly consentId: Schema.refine<ExternalId<"oauthConsent">, Schema.NonEmptyString>;
    } & import("./list-resource.js").OptionalFields<{
        readonly clientId: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
        readonly name: Schema.String;
        readonly scopes: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    }> & import("./list-resource.js").RelationFields<{
        readonly app: import("./list-resource.js").Relation<"clientId", Schema.Struct<{
            readonly id: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
            readonly name: Schema.String;
            readonly redirectUris: Schema.$Array<Schema.refine<Url, Schema.String>>;
            readonly scopes: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
            readonly status: Schema.Literals<readonly ["pending", "approved", "suspended"]>;
            readonly registeredBy: Schema.Union<readonly [Schema.Struct<{
                readonly kind: Schema.Literal<"member">;
                readonly id: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"staff">;
                readonly id: Schema.refine<ExternalId<"staff">, Schema.NonEmptyString>;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"platform">;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"dynamic">;
            }>]>;
            readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        }>>;
    }>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("clientId" | "consentId" | "createdAt" | "name" | "scopes")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly consentId: Schema.refine<ExternalId<"oauthConsent">, Schema.NonEmptyString>;
        readonly clientId: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
        readonly name: Schema.String;
        readonly scopes: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        readonly app: Schema.optionalKey<Schema.NullOr<Schema.Struct<{
            readonly id: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
            readonly name: Schema.String;
            readonly redirectUris: Schema.$Array<Schema.refine<Url, Schema.String>>;
            readonly scopes: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
            readonly status: Schema.Literals<readonly ["pending", "approved", "suspended"]>;
            readonly registeredBy: Schema.Union<readonly [Schema.Struct<{
                readonly kind: Schema.Literal<"member">;
                readonly id: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"staff">;
                readonly id: Schema.refine<ExternalId<"staff">, Schema.NonEmptyString>;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"platform">;
            }>, Schema.Struct<{
                readonly kind: Schema.Literal<"dynamic">;
            }>]>;
            readonly createdAt: Schema.refine<Timestamp, Schema.String>;
        }>>>;
    }>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
}>]>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "creditHeldByTrack" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"list", "GET", "/apps", never, Schema.toCodecStringTree<Schema.Struct<{
    limit: Schema.optional<Schema.decodeTo<Schema.Number, Schema.String, never, never>>;
    cursor: Schema.optional<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    q: Schema.optional<Schema.String>;
    sort: Schema.optional<Schema.refine<readonly import("./list-resource.js").SortKey<"createdAt" | "name" | "status">[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    expand: Schema.optional<Schema.refine<readonly never[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
    fields: Schema.optional<Schema.refine<readonly ("createdAt" | "id" | "name" | "redirectUris" | "registeredBy" | "scopes" | "status")[], Schema.decodeTo<Schema.$Array<Schema.String>, Schema.Union<readonly [Schema.String, Schema.$Array<Schema.String>]>, never, never>>>;
}>>, never, never, Schema.toCodecJson<Schema.Union<readonly [Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
    } & import("./list-resource.js").OptionalFields<{
        readonly name: Schema.String;
        readonly redirectUris: Schema.$Array<Schema.refine<Url, Schema.String>>;
        readonly scopes: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
        readonly status: Schema.Literals<readonly ["pending", "approved", "suspended"]>;
        readonly registeredBy: Schema.Union<readonly [Schema.Struct<{
            readonly kind: Schema.Literal<"member">;
            readonly id: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"staff">;
            readonly id: Schema.refine<ExternalId<"staff">, Schema.NonEmptyString>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"platform">;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"dynamic">;
        }>]>;
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    }> & import("./list-resource.js").RelationFields<{}>>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
    readonly fields: Schema.$Array<Schema.Literals<readonly ("createdAt" | "id" | "name" | "redirectUris" | "registeredBy" | "scopes" | "status")[]>>;
}>, Schema.Struct<{
    readonly items: Schema.$Array<Schema.Struct<{
        readonly id: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
        readonly name: Schema.String;
        readonly redirectUris: Schema.$Array<Schema.refine<Url, Schema.String>>;
        readonly scopes: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
        readonly status: Schema.Literals<readonly ["pending", "approved", "suspended"]>;
        readonly registeredBy: Schema.Union<readonly [Schema.Struct<{
            readonly kind: Schema.Literal<"member">;
            readonly id: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"staff">;
            readonly id: Schema.refine<ExternalId<"staff">, Schema.NonEmptyString>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"platform">;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"dynamic">;
        }>]>;
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    }>>;
    readonly nextCursor: Schema.NullOr<Schema.refine<import("../../types/src/index.js").PageCursor, Schema.String>>;
}>]>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").BadRequest, {
    readonly _tag: "BadRequest";
    readonly reason: "boundUnreadable" | "creditHeldByTrack" | "cursorDisagreesWithQuery" | "cursorMalformed" | "historyFileEmpty" | "notFilterable" | "notSortable" | "periodIncomplete" | "periodInverted" | "periodTooLong" | "preferenceMalformed" | "royaltyEmailNotAllowed" | "royaltyTransportNotOffered" | "royaltyTransportNotTestable" | "spanTooLong" | "unknownView" | "viewKindImmutable";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"register", "POST", "/apps", never, never, Schema.toCodecJson<Schema.Struct<{
    readonly name: Schema.NonEmptyString;
    readonly redirectUris: Schema.NonEmptyArray<Schema.String>;
    readonly scopes: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
}>>, never, Schema.toCodecJson<Schema.Struct<{
    readonly app: Schema.Struct<{
        readonly id: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
        readonly name: Schema.String;
        readonly redirectUris: Schema.$Array<Schema.refine<Url, Schema.String>>;
        readonly scopes: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
        readonly status: Schema.Literals<readonly ["pending", "approved", "suspended"]>;
        readonly registeredBy: Schema.Union<readonly [Schema.Struct<{
            readonly kind: Schema.Literal<"member">;
            readonly id: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"staff">;
            readonly id: Schema.refine<ExternalId<"staff">, Schema.NonEmptyString>;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"platform">;
        }>, Schema.Struct<{
            readonly kind: Schema.Literal<"dynamic">;
        }>]>;
        readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    }>;
    readonly clientSecret: Schema.refine<Secret<"oauthClientSecret">, Schema.NonEmptyString>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Conflict, {
    readonly _tag: "Conflict";
    readonly reason: "audienceImportChanged" | "audiencePlatformOverlaps" | "builtInRoleImmutable" | "historyImportNotApplied" | "historyImportNotInReview" | "historyImportRunning" | "historyImportUnanswered" | "importFileMalformed" | "importRunOpen" | "lastOwner" | "noAudioToSegment" | "oauthClientRegistrationRefused" | "playNotMatched" | "retentionItemPurged" | "roleInUse" | "roleNameTaken" | "royaltyImportRunning" | "royaltyPeriodAlreadyFiled" | "royaltySurveyRunning" | "royaltyTransitionRefused" | "secretAlreadyIssued" | "sourceKeyExists" | "tokenAlreadyRotated" | "tokenExpired" | "trackNotMatched" | "viewSlugTaken";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").PlanLimitReached, {
    readonly _tag: "PlanLimitReached";
    readonly key: "archiveBytes" | "archiveRetentionDays" | "auditHorizonDays" | "developerApi" | "libraryBytes" | "listenerHours" | "seats" | "stations" | "whiteLabelEmbed";
    readonly bound: number;
    readonly used: number;
    readonly unit: "bytes" | "count" | "days" | "hours" | "switch";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"revoke", "DELETE", "/apps/installed/:consentId", Schema.toCodecStringTree<Schema.Struct<{
    consentId: Schema.refine<ExternalId<"oauthConsent">, Schema.NonEmptyString>;
}>>, never, never, never, Schema.toCodecJson<HttpApiSchema.NoContent>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never> | HttpApiEndpoint.HttpApiEndpoint<"suspend", "POST", "/apps/:appId/suspend", Schema.toCodecStringTree<Schema.Struct<{
    appId: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
}>>, never, never, never, Schema.toCodecJson<Schema.Struct<{
    readonly id: Schema.refine<ExternalId<"oauthClient">, Schema.NonEmptyString>;
    readonly name: Schema.String;
    readonly redirectUris: Schema.$Array<Schema.refine<Url, Schema.String>>;
    readonly scopes: Schema.$Record<Schema.String, Schema.$Array<Schema.String>>;
    readonly status: Schema.Literals<readonly ["pending", "approved", "suspended"]>;
    readonly registeredBy: Schema.Union<readonly [Schema.Struct<{
        readonly kind: Schema.Literal<"member">;
        readonly id: Schema.refine<ExternalId<"authUser">, Schema.NonEmptyString>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"staff">;
        readonly id: Schema.refine<ExternalId<"staff">, Schema.NonEmptyString>;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"platform">;
    }>, Schema.Struct<{
        readonly kind: Schema.Literal<"dynamic">;
    }>]>;
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
}>>, Schema.toCodecJson<Schema.decodeTo<Schema.Codec<import("./errors.js").Forbidden, {
    readonly _tag: "Forbidden";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").NotFound, {
    readonly _tag: "NotFound";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").StationReadOnly, {
    readonly _tag: "StationReadOnly";
    readonly reason: string;
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never> | Schema.decodeTo<Schema.Codec<import("./errors.js").Unauthorized, {
    readonly _tag: "Unauthorized";
}, never, never>, Schema.$Record<Schema.String, Schema.Unknown>, never, never>>, never, never>, false>;
