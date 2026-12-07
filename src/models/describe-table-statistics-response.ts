import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tableStatisticsSchema, type TableStatistics } from "./table-statistics.js";

export type DescribeTableStatisticsResponse = {
  /** The Amazon Resource Name (ARN) of the replication task. */
  replicationTaskArn?: string;
  /** The table statistics. */
  tableStatistics?: TableStatistics[];
  /**
   * An optional pagination token provided by a previous request. If this parameter is specified,
   * the response includes only records beyond the marker, up to the value specified by MaxRecords.
   */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTableStatisticsResponseSchema: Schema<DescribeTableStatisticsResponse> =
  s.object<DescribeTableStatisticsResponse>(
    {
      replicationTaskArn: s.optional(s.string()),
      tableStatistics: s.optional(s.array(s.lazy(() => tableStatisticsSchema))),
      marker: s.optional(s.string()),
      _keysMap: {
        replicationTaskArn: "ReplicationTaskArn",
        tableStatistics: "TableStatistics",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
