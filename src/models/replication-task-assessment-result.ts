import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReplicationTaskAssessmentResult = {
  /** The replication task identifier of the task on which the task assessment was run. */
  replicationTaskIdentifier?: string;
  /** The Amazon Resource Name (ARN) of the replication task. */
  replicationTaskArn?: string;
  /** The date the task assessment was completed. */
  replicationTaskLastAssessmentDate?: Date;
  /** The status of the task assessment. */
  assessmentStatus?: string;
  /** The file containing the results of the task assessment. */
  assessmentResultsFile?: string;
  /**
   * The task assessment results in JSON format. The response object only contains this field if you
   * provide DescribeReplicationTaskAssessmentResultsMessage$ReplicationTaskArn in the request.
   */
  assessmentResults?: string;
  /**
   * The URL of the S3 object containing the task assessment results. The response object only
   * contains this field if you provide
   * DescribeReplicationTaskAssessmentResultsMessage$ReplicationTaskArn in the request.
   */
  s3ObjectUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicationTaskAssessmentResultSchema: Schema<ReplicationTaskAssessmentResult> =
  s.object<ReplicationTaskAssessmentResult>(
    {
      replicationTaskIdentifier: s.optional(s.string()),
      replicationTaskArn: s.optional(s.string()),
      replicationTaskLastAssessmentDate: s.optional(s.dateTime()),
      assessmentStatus: s.optional(s.string()),
      assessmentResultsFile: s.optional(s.string()),
      assessmentResults: s.optional(s.string()),
      s3ObjectUrl: s.optional(s.string()),
      _keysMap: {
        replicationTaskIdentifier: "ReplicationTaskIdentifier",
        replicationTaskArn: "ReplicationTaskArn",
        replicationTaskLastAssessmentDate: "ReplicationTaskLastAssessmentDate",
        assessmentStatus: "AssessmentStatus",
        assessmentResultsFile: "AssessmentResultsFile",
        assessmentResults: "AssessmentResults",
        s3ObjectUrl: "S3ObjectUrl",
      },
    },
    { additionalProperties: s.json() },
  );
