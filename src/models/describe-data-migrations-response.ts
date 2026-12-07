import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataMigrationSchema, type DataMigration } from "./data-migration.js";

export type DescribeDataMigrationsResponse = {
  /** Returns information about the data migrations used in the project. */
  dataMigrations?: DataMigration[];
  /**
   * An optional pagination token provided by a previous request. If this parameter is specified,
   * the response includes only records beyond the marker, up to the value specified by MaxRecords.
   */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDataMigrationsResponseSchema: Schema<DescribeDataMigrationsResponse> =
  s.object<DescribeDataMigrationsResponse>(
    {
      dataMigrations: s.optional(s.array(s.lazy(() => dataMigrationSchema))),
      marker: s.optional(s.string()),
      _keysMap: {
        dataMigrations: "DataMigrations",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
