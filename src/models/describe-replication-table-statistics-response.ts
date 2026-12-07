import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tableStatisticsSchema, type TableStatistics } from "./table-statistics.js";

export type DescribeReplicationTableStatisticsResponse = {
  /** The Amazon Resource Name of the replication config. */
  replicationConfigArn?: string;
  /**
   * An optional pagination token provided by a previous request. If this parameter is specified,
   * the response includes only records beyond the marker, up to the value specified by MaxRecords.
   */
  marker?: string;
  /**
   * Returns table statistics on the replication, including table name, rows inserted, rows updated,
   * and rows deleted.
   */
  replicationTableStatistics?: TableStatistics[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeReplicationTableStatisticsResponseSchema: Schema<DescribeReplicationTableStatisticsResponse> =
  s.object<DescribeReplicationTableStatisticsResponse>(
    {
      replicationConfigArn: s.optional(s.string()),
      marker: s.optional(s.string()),
      replicationTableStatistics: s.optional(s.array(s.lazy(() => tableStatisticsSchema))),
      _keysMap: {
        replicationConfigArn: "ReplicationConfigArn",
        marker: "Marker",
        replicationTableStatistics: "ReplicationTableStatistics",
      },
    },
    { additionalProperties: s.json() },
  );
