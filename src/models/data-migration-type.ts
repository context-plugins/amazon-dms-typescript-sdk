import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies if the data migration is full-load only, change data capture (CDC) only, or full-load
 * and CDC.
 */
export const DataMigrationType = {
  FullLoad: "full-load",
  Cdc: "cdc",
  FullLoadAndCdc: "full-load-and-cdc",
} as const;
export type DataMigrationType = (typeof DataMigrationType)[keyof typeof DataMigrationType] | (string & {});

export const dataMigrationTypeSchema: EnumSchema<DataMigrationType> =
  s.enumOf<DataMigrationType>(DataMigrationType);
