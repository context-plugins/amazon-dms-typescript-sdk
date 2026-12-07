import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeReplicationTaskAssessmentResultsMessage = {
  /**
   * The Amazon Resource Name (ARN) string that uniquely identifies the task. When this input
   * parameter is specified, the API returns only one result and ignore the values of the MaxRecords
   * and Marker parameters.
   */
  replicationTaskArn?: string;
  /**
   * The maximum number of records to include in the response. If more records exist than the
   * specified MaxRecords value, a pagination token called a marker is included in the response so
   * that the remaining results can be retrieved. Default: 100 Constraints: Minimum 20, maximum 100.
   */
  maxRecords?: number;
  /**
   * An optional pagination token provided by a previous request. If this parameter is specified,
   * the response includes only records beyond the marker, up to the value specified by MaxRecords.
   */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeReplicationTaskAssessmentResultsMessageSchema: Schema<DescribeReplicationTaskAssessmentResultsMessage> =
  s.object<DescribeReplicationTaskAssessmentResultsMessage>(
    {
      replicationTaskArn: s.optional(s.string()),
      maxRecords: s.optional(s.int()),
      marker: s.optional(s.string()),
      _keysMap: {
        replicationTaskArn: "ReplicationTaskArn",
        maxRecords: "MaxRecords",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
