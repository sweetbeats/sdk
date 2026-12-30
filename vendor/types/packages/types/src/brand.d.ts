import { Schema } from 'effect';
export declare const anyOf: <B extends string>() => (_value: string) => _value is B;
export declare const ExternalIdKind: readonly ['stripeCustomer', 'stripeProduct', 'stripePrice', 'stripeSubscription', 'stripeSubscriptionItem', 'stripeCheckoutSession', 'stripeCoupon', 'stripeDiscount', 'stripeMeter', 'stripeMeterEvent', 'stripeEvent', 'authUser', 'authOrganization', 'authSession', 'authInvitation', 'authRole', 'authApiKey', 'oauthClient', 'oauthConsent', 'webauthnCredential', 'staff', 'cloudflareAccount', 'cloudflareZone', 'secretsStore', 'turnstileSiteKey', 'alchemyDevGeneration', 'd1Database', 'queue', 'workerVersion', 'workflowInstance', 'turnstileWidget', 'aiGateway', 'cloudflareRay', 'importSource', 'cardFingerprint', 'accessClientId', 'spotifyTrack', 'appleMusicSong', 'tidalTrack', 'spotifyClient', 'appleMusicTeam', 'appleMusicKey', 'tidalClient'];
export type ExternalIdKind = (typeof ExternalIdKind)[number];
export type ExternalId<K extends ExternalIdKind> = string & {
    _externalIdBrand: K;
};
export declare const ExternalId: <K extends ExternalIdKind>(_kind: K) => Schema.refine<ExternalId<K>, Schema.NonEmptyString>;
export type Slug<T = unknown> = string & {
    _slugBrand: 'Slug';
    _type: T;
};
export declare const Slug: <T>(pattern: RegExp) => Schema.refine<Slug<T>, Schema.String>;
export declare const SecretKind: readonly ['apiToken', 'oauthAccessToken', 'oauthRefreshToken', 'oauthDeviceCode', 'sourceKey', 'stationToken', 'platformToken', 'inviteToken', 'turnstileResponse', 'operatorToken', 'signingKey', 'authSecret', 'webhookSecret', 'oauthClientSecret', 'siteToken', 'stripeSecretKey', 'turnstileSecret', 'tailToken', 'transducerToken', 'accessServiceToken', 'accessClientSecret', 'cloudflareApiToken', 'stripeWebhookSecret', 'platformPrivateKey', 'spotifyClientSecret', 'appleMusicPrivateKey', 'tidalClientSecret', 'sessionToken', 'password', 'royaltyCredential', 'royaltyVaultKey'];
export type SecretKind = (typeof SecretKind)[number];
export type Secret<K extends SecretKind> = string & {
    _secretBrand: K;
};
export declare const Secret: <K extends SecretKind>(_kind: K) => Schema.refine<Secret<K>, Schema.NonEmptyString>;
export type ApiToken = Secret<'apiToken'>;
export declare const ApiToken: Schema.refine<Secret<"apiToken">, Schema.NonEmptyString>;
export type SecretHash<K extends SecretKind> = string & {
    _secretHashBrand: K;
};
export declare const SecretHash: <K extends SecretKind>(_kind: K) => Schema.refine<SecretHash<K>, Schema.NonEmptyString>;
export type ReleaseVersion = string & {
    _releaseVersionBrand: 'ReleaseVersion';
};
export declare const ReleaseVersion: Schema.refine<ReleaseVersion, Schema.String>;
export type Isrc = string & {
    _isrcBrand: 'Isrc';
};
export declare const Isrc: Schema.decodeTo<Schema.refine<Isrc, Schema.String>, Schema.String, never, never>;
export type Iswc = string & {
    _iswcBrand: 'Iswc';
};
export declare const Iswc: Schema.decodeTo<Schema.refine<Iswc, Schema.String>, Schema.String, never, never>;
export type SshHostKeyFingerprint = string & {
    _sshHostKeyFingerprintBrand: 'SshHostKeyFingerprint';
};
export declare const SshHostKeyFingerprint: Schema.decodeTo<Schema.refine<SshHostKeyFingerprint, Schema.String>, Schema.String, never, never>;
export type SshPublicKey = string & {
    _sshPublicKeyBrand: 'SshPublicKey';
};
export declare const SshPublicKey: Schema.refine<SshPublicKey, Schema.String>;
export type ArtifactHash = string & {
    _artifactHashBrand: 'ArtifactHash';
};
export declare const ArtifactHash: Schema.refine<ArtifactHash, Schema.NonEmptyString>;
export type MigrationName = string & {
    _migrationNameBrand: 'MigrationName';
};
export declare const MigrationName: Schema.refine<MigrationName, Schema.NonEmptyString>;
export type ObjectKey = string & {
    _objectKeyBrand: 'ObjectKey';
};
export declare const ObjectKey: Schema.refine<ObjectKey, Schema.NonEmptyString>;
export type MediaType = string & {
    _mediaTypeBrand: 'MediaType';
};
export declare const MediaType: Schema.refine<MediaType, Schema.String>;
export type Email = string & {
    _emailBrand: 'Email';
};
export declare const Email: Schema.refine<Email, Schema.String>;
export declare const parseEmail: (value: string) => Email | null;
export type Hostname = string & {
    _hostnameBrand: 'Hostname';
};
export declare const Hostname: Schema.refine<Hostname, Schema.String>;
export declare const parseHostname: (value: string) => Hostname | null;
export type IpAddress = string & {
    _ipAddressBrand: 'IpAddress';
};
export declare const IpAddress: Schema.refine<IpAddress, Schema.String>;
export type Url = string & {
    _urlBrand: 'Url';
};
export declare const Url: Schema.refine<Url, Schema.String>;
export type KeyThumbprint = string & {
    _keyThumbprintBrand: 'KeyThumbprint';
};
export declare const KeyThumbprint: Schema.refine<KeyThumbprint, Schema.String>;
export declare const urlAt: (base: Url, path: string) => Url;
export type PublicKeyJwk = string & {
    _publicKeyJwkBrand: 'PublicKeyJwk';
};
export declare const PublicKeyJwk: Schema.refine<PublicKeyJwk, Schema.NonEmptyString>;
export type OriginList = string & {
    _originListBrand: 'OriginList';
};
export declare const OriginList: Schema.refine<OriginList, Schema.String>;
export declare const bearerCredential: <K extends SecretKind>(kind: K, authorization: string | null) => Secret<K> | null;
export declare const headerCredential: <K extends SecretKind>(kind: K, value: string | null) => Secret<K> | null;
