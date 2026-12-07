import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type DescribeDataMigrationsMessage = {
  /** Filters applied to the data migrations. */
  filters?: Filter[];
  /**
   * The maximum number of records to include in the response. If more records exist than the
   * specified MaxRecords value, a pagination token called a marker is included in the response so
   * that the remaining results can be retrieved.
   */
  maxRecords?: number;
  /**
   * An optional pagination token provided by a previous request. If this parameter is specified,
   * the response includes only records beyond the marker, up to the value specified by MaxRecords.
   */
  marker?: string;
  /**
   * An option to set to avoid returning information about settings. Use this to reduce overhead
   * when setting information is too large. To use this option, choose true; otherwise, choose false
   * (the default).
   */
  withoutSettings?: boolean;
  /**
   * An option to set to avoid returning information about statistics. Use this to reduce overhead
   * when statistics information is too large. To use this option, choose true; otherwise, choose
   * false (the default).
   */
  withoutStatistics?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDataMigrationsMessageSchema: Schema<DescribeDataMigrationsMessage> =
  s.object<DescribeDataMigrationsMessage>(
    {
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxRecords: s.optional(s.int()),
      marker: s.optional(s.string()),
      withoutSettings: s.optional(s.boolean()),
      withoutStatistics: s.optional(s.boolean()),
      _keysMap: {
        filters: "Filters",
        maxRecords: "MaxRecords",
        marker: "Marker",
        withoutSettings: "WithoutSettings",
        withoutStatistics: "WithoutStatistics",
      },
    },
    { additionalProperties: s.json() },
  );
