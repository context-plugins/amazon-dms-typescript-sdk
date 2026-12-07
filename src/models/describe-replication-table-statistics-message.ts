import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type DescribeReplicationTableStatisticsMessage = {
  /** The replication config to describe. */
  replicationConfigArn: string;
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
  /** Filters applied to the replication table statistics. */
  filters?: Filter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeReplicationTableStatisticsMessageSchema: Schema<DescribeReplicationTableStatisticsMessage> =
  s.object<DescribeReplicationTableStatisticsMessage>(
    {
      replicationConfigArn: s.string(),
      maxRecords: s.optional(s.int()),
      marker: s.optional(s.string()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        replicationConfigArn: "ReplicationConfigArn",
        maxRecords: "MaxRecords",
        marker: "Marker",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
