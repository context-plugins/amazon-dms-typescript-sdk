import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether the data migration is full-load only, change data capture (CDC) only, or
 * full-load and CDC.
 */
export const DataMigrationTypeDataMigration = {
  FullLoad: "full-load",
  Cdc: "cdc",
  FullLoadAndCdc: "full-load-and-cdc",
} as const;
export type DataMigrationTypeDataMigration =
  | (typeof DataMigrationTypeDataMigration)[keyof typeof DataMigrationTypeDataMigration]
  | (string & {});

export const dataMigrationTypeDataMigrationSchema: EnumSchema<DataMigrationTypeDataMigration> =
  s.enumOf<DataMigrationTypeDataMigration>(DataMigrationTypeDataMigration);
