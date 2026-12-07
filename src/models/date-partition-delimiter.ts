import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Specifies a date separating delimiter to use during folder partitioning. The default value is
 * SLASH. Use this parameter when DatePartitionedEnabled is set to true.
 */
export const DatePartitionDelimiter = {
  Slash: "SLASH",
  Underscore: "UNDERSCORE",
  Dash: "DASH",
  None: "NONE",
} as const;
export type DatePartitionDelimiter =
  | (typeof DatePartitionDelimiter)[keyof typeof DatePartitionDelimiter]
  | (string & {});

export const datePartitionDelimiterSchema: EnumSchema<DatePartitionDelimiter> =
  s.enumOf<DatePartitionDelimiter>(DatePartitionDelimiter);
