import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * This setting determines how DMS handles the target tables before starting a data migration,
 * either by leaving them untouched, dropping and recreating them, or truncating the existing data
 * in the target tables.
 */
export const TablePreparationMode = {
  DoNothing: "do-nothing",
  Truncate: "truncate",
  DropTablesOnTarget: "drop-tables-on-target",
} as const;
export type TablePreparationMode =
  | (typeof TablePreparationMode)[keyof typeof TablePreparationMode]
  | (string & {});

export const tablePreparationModeSchema: EnumSchema<TablePreparationMode> =
  s.enumOf<TablePreparationMode>(TablePreparationMode);
