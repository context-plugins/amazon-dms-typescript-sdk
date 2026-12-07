import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates the mode used to fetch CDC data. */
export const TlogAccessMode = {
  BackupOnly: "BackupOnly",
  PreferBackup: "PreferBackup",
  PreferTlog: "PreferTlog",
  TlogOnly: "TlogOnly",
} as const;
export type TlogAccessMode = (typeof TlogAccessMode)[keyof typeof TlogAccessMode] | (string & {});

export const tlogAccessModeSchema: EnumSchema<TlogAccessMode> = s.enumOf<TlogAccessMode>(TlogAccessMode);
