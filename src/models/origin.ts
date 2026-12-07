import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies whether to retrieve metadata from the source or target tree. Valid values: SOURCE |
 * TARGET
 */
export const Origin = {
  Source: "SOURCE",
  Target: "TARGET",
} as const;
export type Origin = (typeof Origin)[keyof typeof Origin] | (string & {});

export const originSchema: EnumSchema<Origin> = s.enumOf<Origin>(Origin);
