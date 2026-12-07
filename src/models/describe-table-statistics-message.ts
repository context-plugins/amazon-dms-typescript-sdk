import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type DescribeTableStatisticsMessage = {
  /** The Amazon Resource Name (ARN) of the replication task. */
  replicationTaskArn: string;
  /**
   * The maximum number of records to include in the response. If more records exist than the
   * specified MaxRecords value, a pagination token called a marker is included in the response so
   * that the remaining results can be retrieved. Default: 100 Constraints: Minimum 20, maximum 500.
   */
  maxRecords?: number;
  /**
   * An optional pagination token provided by a previous request. If this parameter is specified,
   * the response includes only records beyond the marker, up to the value specified by MaxRecords.
   */
  marker?: string;
  /**
   * Filters applied to table statistics. Valid filter names: schema-name | table-name | table-state
   * A combination of filters creates an AND condition where each record matches all specified
   * filters.
   */
  filters?: Filter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTableStatisticsMessageSchema: Schema<DescribeTableStatisticsMessage> =
  s.object<DescribeTableStatisticsMessage>(
    {
      replicationTaskArn: s.string(),
      maxRecords: s.optional(s.int()),
      marker: s.optional(s.string()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        replicationTaskArn: "ReplicationTaskArn",
        maxRecords: "MaxRecords",
        marker: "Marker",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
