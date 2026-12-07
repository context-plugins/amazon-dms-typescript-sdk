import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  replicationTaskAssessmentResultSchema,
  type ReplicationTaskAssessmentResult,
} from "./replication-task-assessment-result.js";

export type DescribeReplicationTaskAssessmentResultsResponse = {
  /**
   * An optional pagination token provided by a previous request. If this parameter is specified,
   * the response includes only records beyond the marker, up to the value specified by MaxRecords.
   */
  marker?: string;
  /**
   * - The Amazon S3 bucket where the task assessment report is located.
   */
  bucketName?: string;
  /** The task assessment report. */
  replicationTaskAssessmentResults?: ReplicationTaskAssessmentResult[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeReplicationTaskAssessmentResultsResponseSchema: Schema<DescribeReplicationTaskAssessmentResultsResponse> =
  s.object<DescribeReplicationTaskAssessmentResultsResponse>(
    {
      marker: s.optional(s.string()),
      bucketName: s.optional(s.string()),
      replicationTaskAssessmentResults: s.optional(
        s.array(s.lazy(() => replicationTaskAssessmentResultSchema)),
      ),
      _keysMap: {
        marker: "Marker",
        bucketName: "BucketName",
        replicationTaskAssessmentResults: "ReplicationTaskAssessmentResults",
      },
    },
    { additionalProperties: s.json() },
  );
