import { Schema } from 'effect';
export declare const STORAGE_USAGE_SQL = "SELECT\n  COALESCE((SELECT SUM(bytes) FROM tracks WHERE deleted_at IS NULL), 0)\n  + COALESCE((SELECT SUM(bytes) FROM station_tracks\n    WHERE station_id = ? AND deleted_at IS NULL), 0) AS trackBytes,\n  COALESCE((SELECT SUM(bytes) FROM tapes\n    WHERE station_id = ? AND deleted_at IS NULL), 0) AS tapeBytes";
export declare const storageUsageSchema: Schema.Struct<{
    readonly trackBytes: Schema.Int;
    readonly tapeBytes: Schema.Int;
    readonly totalBytes: Schema.Int;
}>;
export interface StorageUsage extends Schema.Struct.Type<typeof storageUsageSchema.fields> {
}
