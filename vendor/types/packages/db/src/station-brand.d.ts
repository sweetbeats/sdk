import { Schema } from 'effect';
export declare const BrandKind: readonly ['logo', 'favicon', 'share'];
export type BrandKind = (typeof BrandKind)[number];
export declare const BrandImageType: readonly ['image/png', 'image/jpeg', 'image/webp', 'image/x-icon', 'image/svg+xml'];
export type BrandImageType = (typeof BrandImageType)[number];
export declare const BRAND_EXTENSIONS: {
    readonly 'image/png': 'png';
    readonly 'image/jpeg': 'jpg';
    readonly 'image/webp': 'webp';
    readonly 'image/x-icon': 'ico';
    readonly 'image/svg+xml': 'svg';
};
export type BrandExtension = (typeof BRAND_EXTENSIONS)[BrandImageType];
export declare const BRAND_LIMITS: {
    readonly logo: {
        readonly maxBytes: number;
        readonly types: readonly ["image/png", "image/jpeg", "image/webp", "image/svg+xml"];
    };
    readonly favicon: {
        readonly maxBytes: number;
        readonly types: readonly ["image/png", "image/jpeg", "image/webp", "image/x-icon", "image/svg+xml"];
    };
    readonly share: {
        readonly maxBytes: number;
        readonly types: readonly ["image/png", "image/jpeg", "image/webp"];
    };
};
export type BrandHash = string & {
    _brandHashBrand: 'BrandHash';
};
export declare const BrandHash: Schema.refine<BrandHash, Schema.String>;
export type BrandObjectKey = string & {
    _brandObjectKeyBrand: 'BrandObjectKey';
};
export declare const BRAND_KEY_PATTERN: RegExp;
export declare const BrandObjectKey: (kind: BrandKind) => Schema.refine<BrandObjectKey, Schema.String>;
export declare const brandAssetSchemas: {
    readonly logo: Schema.Struct<{
        readonly key: Schema.refine<BrandObjectKey, Schema.String>;
        readonly contentType: Schema.Literals<readonly ["image/png", "image/jpeg", "image/webp", "image/x-icon", "image/svg+xml"]>;
        readonly bytes: Schema.Int;
        readonly hash: Schema.refine<BrandHash, Schema.String>;
    }>;
    readonly favicon: Schema.Struct<{
        readonly key: Schema.refine<BrandObjectKey, Schema.String>;
        readonly contentType: Schema.Literals<readonly ["image/png", "image/jpeg", "image/webp", "image/x-icon", "image/svg+xml"]>;
        readonly bytes: Schema.Int;
        readonly hash: Schema.refine<BrandHash, Schema.String>;
    }>;
    readonly share: Schema.Struct<{
        readonly key: Schema.refine<BrandObjectKey, Schema.String>;
        readonly contentType: Schema.Literals<readonly ["image/png", "image/jpeg", "image/webp", "image/x-icon", "image/svg+xml"]>;
        readonly bytes: Schema.Int;
        readonly hash: Schema.refine<BrandHash, Schema.String>;
    }>;
};
export type BrandAsset = (typeof brandAssetSchemas)[BrandKind]['Type'];
export declare const themeAssetsSchema: Schema.Struct<{
    readonly logo: Schema.optionalKey<Schema.Struct<{
        readonly key: Schema.refine<BrandObjectKey, Schema.String>;
        readonly contentType: Schema.Literals<readonly ["image/png", "image/jpeg", "image/webp", "image/x-icon", "image/svg+xml"]>;
        readonly bytes: Schema.Int;
        readonly hash: Schema.refine<BrandHash, Schema.String>;
    }>>;
    readonly favicon: Schema.optionalKey<Schema.Struct<{
        readonly key: Schema.refine<BrandObjectKey, Schema.String>;
        readonly contentType: Schema.Literals<readonly ["image/png", "image/jpeg", "image/webp", "image/x-icon", "image/svg+xml"]>;
        readonly bytes: Schema.Int;
        readonly hash: Schema.refine<BrandHash, Schema.String>;
    }>>;
    readonly share: Schema.optionalKey<Schema.Struct<{
        readonly key: Schema.refine<BrandObjectKey, Schema.String>;
        readonly contentType: Schema.Literals<readonly ["image/png", "image/jpeg", "image/webp", "image/x-icon", "image/svg+xml"]>;
        readonly bytes: Schema.Int;
        readonly hash: Schema.refine<BrandHash, Schema.String>;
    }>>;
}>;
export type ThemeAssets = typeof themeAssetsSchema.Type;
export declare const themeAssetsField: Schema.optionalKey<Schema.NullishOr<Schema.Struct<{
    readonly logo: Schema.optionalKey<Schema.Struct<{
        readonly key: Schema.refine<BrandObjectKey, Schema.String>;
        readonly contentType: Schema.Literals<readonly ["image/png", "image/jpeg", "image/webp", "image/x-icon", "image/svg+xml"]>;
        readonly bytes: Schema.Int;
        readonly hash: Schema.refine<BrandHash, Schema.String>;
    }>>;
    readonly favicon: Schema.optionalKey<Schema.Struct<{
        readonly key: Schema.refine<BrandObjectKey, Schema.String>;
        readonly contentType: Schema.Literals<readonly ["image/png", "image/jpeg", "image/webp", "image/x-icon", "image/svg+xml"]>;
        readonly bytes: Schema.Int;
        readonly hash: Schema.refine<BrandHash, Schema.String>;
    }>>;
    readonly share: Schema.optionalKey<Schema.Struct<{
        readonly key: Schema.refine<BrandObjectKey, Schema.String>;
        readonly contentType: Schema.Literals<readonly ["image/png", "image/jpeg", "image/webp", "image/x-icon", "image/svg+xml"]>;
        readonly bytes: Schema.Int;
        readonly hash: Schema.refine<BrandHash, Schema.String>;
    }>>;
}>>>;
export declare const themeAssetsFromJson: Schema.fromJsonString<Schema.Struct<{
    readonly logo: Schema.optionalKey<Schema.Struct<{
        readonly key: Schema.refine<BrandObjectKey, Schema.String>;
        readonly contentType: Schema.Literals<readonly ["image/png", "image/jpeg", "image/webp", "image/x-icon", "image/svg+xml"]>;
        readonly bytes: Schema.Int;
        readonly hash: Schema.refine<BrandHash, Schema.String>;
    }>>;
    readonly favicon: Schema.optionalKey<Schema.Struct<{
        readonly key: Schema.refine<BrandObjectKey, Schema.String>;
        readonly contentType: Schema.Literals<readonly ["image/png", "image/jpeg", "image/webp", "image/x-icon", "image/svg+xml"]>;
        readonly bytes: Schema.Int;
        readonly hash: Schema.refine<BrandHash, Schema.String>;
    }>>;
    readonly share: Schema.optionalKey<Schema.Struct<{
        readonly key: Schema.refine<BrandObjectKey, Schema.String>;
        readonly contentType: Schema.Literals<readonly ["image/png", "image/jpeg", "image/webp", "image/x-icon", "image/svg+xml"]>;
        readonly bytes: Schema.Int;
        readonly hash: Schema.refine<BrandHash, Schema.String>;
    }>>;
}>>;
export declare const brandShapeSchema: Schema.Union<readonly [Schema.Struct<{
    readonly shape: Schema.Literal<"any">;
}>, Schema.Struct<{
    readonly shape: Schema.Literal<"square">;
}>, Schema.Struct<{
    readonly shape: Schema.Literal<"exact">;
    readonly width: Schema.Int;
    readonly height: Schema.Int;
}>]>;
export type BrandShape = typeof brandShapeSchema.Type;
export declare const BRAND_SHAPES: {
    readonly logo: {
        readonly shape: 'any';
    };
    readonly favicon: {
        readonly shape: 'square';
    };
    readonly share: {
        readonly shape: 'exact';
        readonly width: 1200;
        readonly height: 630;
    };
};
export declare const SvgFindingCode: readonly ['script', 'eventAttribute', 'javascriptUrl', 'foreignObject', 'externalReference', 'entityDeclaration'];
export type SvgFindingCode = (typeof SvgFindingCode)[number];
export declare const svgFindingSchema: Schema.Struct<{
    readonly code: Schema.Literals<readonly ["script", "eventAttribute", "javascriptUrl", "foreignObject", "externalReference", "entityDeclaration"]>;
    readonly detail: Schema.String;
}>;
export type SvgFinding = typeof svgFindingSchema.Type;
export declare const brandRefusalSchema: Schema.Union<readonly [Schema.Struct<{
    readonly reason: Schema.Literal<"lengthRequired">;
}>, Schema.Struct<{
    readonly reason: Schema.Literal<"tooLarge">;
    readonly maxBytes: Schema.Int;
}>, Schema.Struct<{
    readonly reason: Schema.Literal<"unsupportedType">;
}>, Schema.Struct<{
    readonly reason: Schema.Literal<"typeNotAllowed">;
    readonly contentType: Schema.Literals<readonly ["image/png", "image/jpeg", "image/webp", "image/x-icon", "image/svg+xml"]>;
}>, Schema.Struct<{
    readonly reason: Schema.Literal<"unsafeSvg">;
    readonly findings: Schema.$Array<Schema.Struct<{
        readonly code: Schema.Literals<readonly ["script", "eventAttribute", "javascriptUrl", "foreignObject", "externalReference", "entityDeclaration"]>;
        readonly detail: Schema.String;
    }>>;
}>, Schema.Struct<{
    readonly reason: Schema.Literal<"unreadableSize">;
    readonly required: Schema.Union<readonly [Schema.Struct<{
        readonly shape: Schema.Literal<"any">;
    }>, Schema.Struct<{
        readonly shape: Schema.Literal<"square">;
    }>, Schema.Struct<{
        readonly shape: Schema.Literal<"exact">;
        readonly width: Schema.Int;
        readonly height: Schema.Int;
    }>]>;
}>, Schema.Struct<{
    readonly reason: Schema.Literal<"wrongSize">;
    readonly width: Schema.Int;
    readonly height: Schema.Int;
    readonly required: Schema.Union<readonly [Schema.Struct<{
        readonly shape: Schema.Literal<"any">;
    }>, Schema.Struct<{
        readonly shape: Schema.Literal<"square">;
    }>, Schema.Struct<{
        readonly shape: Schema.Literal<"exact">;
        readonly width: Schema.Int;
        readonly height: Schema.Int;
    }>]>;
}>, Schema.Struct<{
    readonly reason: Schema.Literal<"busy">;
}>]>;
export type BrandRefusal = typeof brandRefusalSchema.Type;
