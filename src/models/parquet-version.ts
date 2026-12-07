import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The version of the Apache Parquet format that you want to use: parquet_1_0 (the default) or
 * parquet_2_0.
 */
export const ParquetVersion = {
  Parquet10: "parquet-1-0",
  Parquet20: "parquet-2-0",
} as const;
export type ParquetVersion = (typeof ParquetVersion)[keyof typeof ParquetVersion] | (string & {});

export const parquetVersionSchema: EnumSchema<ParquetVersion> = s.enumOf<ParquetVersion>(ParquetVersion);
