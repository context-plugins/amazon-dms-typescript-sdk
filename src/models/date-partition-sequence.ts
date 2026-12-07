import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Identifies the sequence of the date format to use during folder partitioning. The default value
 * is YYYYMMDD. Use this parameter when DatePartitionedEnabled is set to true.
 */
export const DatePartitionSequence = {
  Yyyymmdd: "YYYYMMDD",
  Yyyymmddhh: "YYYYMMDDHH",
  Yyyymm: "YYYYMM",
  Mmyyyydd: "MMYYYYDD",
  Ddmmyyyy: "DDMMYYYY",
} as const;
export type DatePartitionSequence =
  | (typeof DatePartitionSequence)[keyof typeof DatePartitionSequence]
  | (string & {});

export const datePartitionSequenceSchema: EnumSchema<DatePartitionSequence> =
  s.enumOf<DatePartitionSequence>(DatePartitionSequence);
