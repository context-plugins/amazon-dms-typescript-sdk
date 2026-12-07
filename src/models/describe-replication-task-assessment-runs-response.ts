import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  replicationTaskAssessmentRunSchema,
  type ReplicationTaskAssessmentRun,
} from "./replication-task-assessment-run.js";

export type DescribeReplicationTaskAssessmentRunsResponse = {
  /**
   * A pagination token returned for you to pass to a subsequent request. If you pass this token as
   * the Marker value in a subsequent request, the response includes only records beyond the marker,
   * up to the value specified in the request by MaxRecords.
   */
  marker?: string;
  /** One or more premigration assessment runs as specified by Filters. */
  replicationTaskAssessmentRuns?: ReplicationTaskAssessmentRun[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeReplicationTaskAssessmentRunsResponseSchema: Schema<DescribeReplicationTaskAssessmentRunsResponse> =
  s.object<DescribeReplicationTaskAssessmentRunsResponse>(
    {
      marker: s.optional(s.string()),
      replicationTaskAssessmentRuns: s.optional(s.array(s.lazy(() => replicationTaskAssessmentRunSchema))),
      _keysMap: {
        marker: "Marker",
        replicationTaskAssessmentRuns: "ReplicationTaskAssessmentRuns",
      },
    },
    { additionalProperties: s.json() },
  );
