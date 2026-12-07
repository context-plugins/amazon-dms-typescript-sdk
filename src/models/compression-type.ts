import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * An optional parameter to use GZIP to compress the target files. Set to GZIP to compress the
 * target files. Either set this parameter to NONE (the default) or don't use it to leave the files
 * uncompressed. This parameter applies to both .csv and .parquet file formats.
 */
export const CompressionType = {
  None: "none",
  Gzip: "gzip",
} as const;
export type CompressionType = (typeof CompressionType)[keyof typeof CompressionType] | (string & {});

export const compressionTypeSchema: EnumSchema<CompressionType> = s.enumOf<CompressionType>(CompressionType);
