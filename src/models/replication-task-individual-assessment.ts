import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReplicationTaskIndividualAssessment = {
  /** Amazon Resource Name (ARN) of this individual assessment. */
  replicationTaskIndividualAssessmentArn?: string;
  /** ARN of the premigration assessment run that is created to run this individual assessment. */
  replicationTaskAssessmentRunArn?: string;
  /** Name of this individual assessment. */
  individualAssessmentName?: string;
  /**
   * Individual assessment status. This status can have one of the following values: "cancelled"
   * "error" "failed" "passed" "pending" "skipped" "running"
   */
  status?: string;
  /**
   * Date when this individual assessment was started as part of running the
   * StartReplicationTaskAssessmentRun operation.
   */
  replicationTaskIndividualAssessmentStartDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicationTaskIndividualAssessmentSchema: Schema<ReplicationTaskIndividualAssessment> =
  s.object<ReplicationTaskIndividualAssessment>(
    {
      replicationTaskIndividualAssessmentArn: s.optional(s.string()),
      replicationTaskAssessmentRunArn: s.optional(s.string()),
      individualAssessmentName: s.optional(s.string()),
      status: s.optional(s.string()),
      replicationTaskIndividualAssessmentStartDate: s.optional(s.dateTime()),
      _keysMap: {
        replicationTaskIndividualAssessmentArn: "ReplicationTaskIndividualAssessmentArn",
        replicationTaskAssessmentRunArn: "ReplicationTaskAssessmentRunArn",
        individualAssessmentName: "IndividualAssessmentName",
        status: "Status",
        replicationTaskIndividualAssessmentStartDate: "ReplicationTaskIndividualAssessmentStartDate",
      },
    },
    { additionalProperties: s.json() },
  );
