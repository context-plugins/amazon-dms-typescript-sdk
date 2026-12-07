import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The format of the data that you want to use for output. You can choose one of the following: csv
 * : This is a row-based file format with comma-separated values (.csv). parquet : Apache Parquet
 * (.parquet) is a columnar storage file format that features efficient compression and provides
 * faster query response.
 */
export const DataFormat = {
  Csv: "csv",
  Parquet: "parquet",
} as const;
export type DataFormat = (typeof DataFormat)[keyof typeof DataFormat] | (string & {});

export const dataFormatSchema: EnumSchema<DataFormat> = s.enumOf<DataFormat>(DataFormat);
