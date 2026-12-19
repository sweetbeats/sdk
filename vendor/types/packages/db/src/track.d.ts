import { ExternalId, Isrc, Iswc, MediaType, MemberId, ObjectKey, Timestamp, Url, Uuid } from '../../types/src/index.js';
import { Schema } from 'effect';
import { type AsCreationAttributes, type AsUpdateAttributes } from './model.js';
export declare const TrackFieldSource: readonly ['match'];
export type TrackFieldSource = (typeof TrackFieldSource)[number];
export declare const trackSchema: Schema.Struct<{
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<Track>, Schema.String>;
    readonly title: Schema.NonEmptyString;
    readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<Isrc, Schema.String>, Schema.String, never, never>>>;
    readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<Iswc, Schema.String>, Schema.String, never, never>>>;
    readonly durationMs: Schema.Int;
    readonly objectKey: Schema.refine<ObjectKey, Schema.NonEmptyString>;
    readonly contentType: Schema.refine<MediaType, Schema.String>;
    readonly bytes: Schema.Int;
    readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<ObjectKey, Schema.NonEmptyString>>>;
    readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly playCount: Schema.Int;
    readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<MemberId, Schema.String>>>;
    readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
    readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<Url, Schema.String>>>;
    readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
    readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
    readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
    readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
    readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
    readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
    readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
    readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
    readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
}>;
export interface Track extends Schema.Struct.Type<typeof trackSchema.fields> {
}
export type TrackCreateInput = Omit<AsCreationAttributes<Track>, 'objectKey' | 'contentType' | 'bytes' | 'uploadedAt' | 'manifestKey' | 'segmentedAt' | 'segmentError' | 'playCount' | 'lastPlayedAt' | 'uploadedBy' | 'purgedAt' | 'matchedTitle' | 'matchedArtist' | 'matchedAlbum' | 'artworkUrl' | 'artworkSource' | 'spotifyId' | 'appleMusicId' | 'tidalId' | 'correlation' | 'correlatedAt' | 'correlationAskedAt' | 'isrcSource' | 'labelSource' | 'composerSource' | 'iswcSource'>;
export type TrackUpdateInput = AsUpdateAttributes<Omit<Track, 'objectKey' | 'contentType' | 'bytes' | 'uploadedAt' | 'manifestKey' | 'segmentError' | 'matchedTitle' | 'matchedArtist' | 'matchedAlbum' | 'artworkUrl' | 'artworkSource' | 'spotifyId' | 'appleMusicId' | 'tidalId' | 'correlation' | 'correlatedAt' | 'correlationAskedAt' | 'isrcSource' | 'labelSource' | 'composerSource' | 'iswcSource'>>;
export declare const trackCreateInputSchema: Schema.Struct<{
    readonly title: Schema.NonEmptyString;
    readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<Isrc, Schema.String>, Schema.String, never, never>>>;
    readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<Iswc, Schema.String>, Schema.String, never, never>>>;
    readonly durationMs: Schema.Int;
}>;
export declare const trackUpdateInputSchema: Schema.Struct<{
    readonly title: Schema.optionalKey<Schema.NonEmptyString>;
    readonly artist: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.String>>>;
    readonly album: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.String>>>;
    readonly isrc: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<Isrc, Schema.String>, Schema.String, never, never>>>>;
    readonly label: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.String>>>;
    readonly composer: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.String>>>;
    readonly iswc: Schema.optionalKey<Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<Iswc, Schema.String>, Schema.String, never, never>>>>;
    readonly durationMs: Schema.optionalKey<Schema.Int>;
}>;
export declare const tagSchema: Schema.Struct<{
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<Tag>, Schema.String>;
    readonly name: Schema.NonEmptyString;
}>;
export interface Tag extends Schema.Struct.Type<typeof tagSchema.fields> {
}
export declare const tagCreateInputSchema: Schema.Struct<{
    readonly name: Schema.NonEmptyString;
}>;
export type TagCreateInput = AsCreationAttributes<Tag>;
export declare const taggedTrackSchema: Schema.Struct<{
    readonly createdAt: Schema.refine<Timestamp, Schema.String>;
    readonly updatedAt: Schema.refine<Timestamp, Schema.String>;
    readonly deletedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly id: Schema.refine<Uuid<Track>, Schema.String>;
    readonly title: Schema.NonEmptyString;
    readonly artist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly album: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly isrc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<Isrc, Schema.String>, Schema.String, never, never>>>;
    readonly label: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly composer: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly iswc: Schema.optionalKey<Schema.NullishOr<Schema.decodeTo<Schema.refine<Iswc, Schema.String>, Schema.String, never, never>>>;
    readonly durationMs: Schema.Int;
    readonly objectKey: Schema.refine<ObjectKey, Schema.NonEmptyString>;
    readonly contentType: Schema.refine<MediaType, Schema.String>;
    readonly bytes: Schema.Int;
    readonly uploadedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly manifestKey: Schema.optionalKey<Schema.NullishOr<Schema.refine<ObjectKey, Schema.NonEmptyString>>>;
    readonly segmentedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly segmentError: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly playCount: Schema.Int;
    readonly lastPlayedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly uploadedBy: Schema.optionalKey<Schema.NullishOr<Schema.refine<MemberId, Schema.String>>>;
    readonly purgedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly matchedTitle: Schema.optionalKey<Schema.NullishOr<Schema.NonEmptyString>>;
    readonly matchedArtist: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly matchedAlbum: Schema.optionalKey<Schema.NullishOr<Schema.String>>;
    readonly artworkUrl: Schema.optionalKey<Schema.NullishOr<Schema.refine<Url, Schema.String>>>;
    readonly artworkSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["spotify", "appleMusic", "tidal"]>>>;
    readonly spotifyId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"spotifyTrack">, Schema.NonEmptyString>>>;
    readonly appleMusicId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"appleMusicSong">, Schema.NonEmptyString>>>;
    readonly tidalId: Schema.optionalKey<Schema.NullishOr<Schema.refine<ExternalId<"tidalTrack">, Schema.NonEmptyString>>>;
    readonly correlation: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["pending", "matched", "no-match", "rejected"]>>>;
    readonly correlatedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly correlationAskedAt: Schema.optionalKey<Schema.NullishOr<Schema.refine<Timestamp, Schema.String>>>;
    readonly isrcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
    readonly labelSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
    readonly composerSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
    readonly iswcSource: Schema.optionalKey<Schema.NullishOr<Schema.Literals<readonly ["match"]>>>;
    readonly tags: Schema.$Array<Schema.NonEmptyString>;
}>;
export interface TaggedTrack extends Schema.Struct.Type<typeof taggedTrackSchema.fields> {
}
export declare const trackIdSchema: Schema.refine<Uuid<Track>, Schema.String>;
