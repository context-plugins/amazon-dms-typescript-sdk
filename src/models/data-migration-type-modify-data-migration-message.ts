import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The new migration type for the data migration. */
export const DataMigrationTypeModifyDataMigrationMessage = {
  FullLoad: "full-load",
  Cdc: "cdc",
  FullLoadAndCdc: "full-load-and-cdc",
} as const;
export type DataMigrationTypeModifyDataMigrationMessage =
  | (typeof DataMigrationTypeModifyDataMigrationMessage)[keyof typeof DataMigrationTypeModifyDataMigrationMessage]
  | (string & {});

export const dataMigrationTypeModifyDataMigrationMessageSchema: EnumSchema<DataMigrationTypeModifyDataMigrationMessage> =
  s.enumOf<DataMigrationTypeModifyDataMigrationMessage>(DataMigrationTypeModifyDataMigrationMessage);
