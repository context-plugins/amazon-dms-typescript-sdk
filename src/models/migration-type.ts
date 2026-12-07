import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The migration type. Valid values: full-load | cdc | full-load-and-cdc */
export const MigrationType = {
  FullLoad: "full-load",
  Cdc: "cdc",
  FullLoadAndCdc: "full-load-and-cdc",
} as const;
export type MigrationType = (typeof MigrationType)[keyof typeof MigrationType] | (string & {});

export const migrationTypeSchema: EnumSchema<MigrationType> = s.enumOf<MigrationType>(MigrationType);
