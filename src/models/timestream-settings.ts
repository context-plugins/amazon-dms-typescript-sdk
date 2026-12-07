import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TimestreamSettings = {
  /** Database name for the endpoint. */
  databaseName: string;
  /**
   * Set this attribute to specify the length of time to store all of the tables in memory that are
   * migrated into Amazon Timestream from the source database. Time is measured in units of hours.
   * When Timestream data comes in, it first resides in memory for the specified duration, which
   * allows quick access to it.
   */
  memoryDuration: number;
  /**
   * Set this attribute to specify the default magnetic duration applied to the Amazon Timestream
   * tables in days. This is the number of days that records remain in magnetic store before being
   * discarded. For more information, see Storage in the Amazon Timestream Developer Guide.
   */
  magneticDuration: number;
  /**
   * Set this attribute to true to specify that DMS only applies inserts and updates, and not
   * deletes. Amazon Timestream does not allow deleting records, so if this value is false, DMS
   * nulls out the corresponding record in the Timestream database rather than deleting it.
   */
  cdcInsertsAndUpdates?: boolean;
  /**
   * Set this attribute to true to enable memory store writes. When this value is false, DMS does
   * not write records that are older in days than the value specified in MagneticDuration, because
   * Amazon Timestream does not allow memory writes by default. For more information, see Storage in
   * the Amazon Timestream Developer Guide.
   */
  enableMagneticStoreWrites?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timestreamSettingsSchema: Schema<TimestreamSettings> = s.object<TimestreamSettings>(
  {
    databaseName: s.string(),
    memoryDuration: s.int(),
    magneticDuration: s.int(),
    cdcInsertsAndUpdates: s.optional(s.boolean()),
    enableMagneticStoreWrites: s.optional(s.boolean()),
    _keysMap: {
      databaseName: "DatabaseName",
      memoryDuration: "MemoryDuration",
      magneticDuration: "MagneticDuration",
      cdcInsertsAndUpdates: "CdcInsertsAndUpdates",
      enableMagneticStoreWrites: "EnableMagneticStoreWrites",
    },
  },
  { additionalProperties: s.json() },
);
