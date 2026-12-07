import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  replicationTaskIndividualAssessmentSchema,
  type ReplicationTaskIndividualAssessment,
} from "./replication-task-individual-assessment.js";

export type DescribeReplicationTaskIndividualAssessmentsResponse = {
  /**
   * A pagination token returned for you to pass to a subsequent request. If you pass this token as
   * the Marker value in a subsequent request, the response includes only records beyond the marker,
   * up to the value specified in the request by MaxRecords.
   */
  marker?: string;
  /** One or more individual assessments as specified by Filters. */
  replicationTaskIndividualAssessments?: ReplicationTaskIndividualAssessment[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeReplicationTaskIndividualAssessmentsResponseSchema: Schema<DescribeReplicationTaskIndividualAssessmentsResponse> =
  s.object<DescribeReplicationTaskIndividualAssessmentsResponse>(
    {
      marker: s.optional(s.string()),
      replicationTaskIndividualAssessments: s.optional(
        s.array(s.lazy(() => replicationTaskIndividualAssessmentSchema)),
      ),
      _keysMap: {
        marker: "Marker",
        replicationTaskIndividualAssessments: "ReplicationTaskIndividualAssessments",
      },
    },
    { additionalProperties: s.json() },
  );
