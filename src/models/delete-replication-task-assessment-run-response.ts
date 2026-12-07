import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  replicationTaskAssessmentRunSchema,
  type ReplicationTaskAssessmentRun,
} from "./replication-task-assessment-run.js";

export type DeleteReplicationTaskAssessmentRunResponse = {
  replicationTaskAssessmentRun?: ReplicationTaskAssessmentRun;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteReplicationTaskAssessmentRunResponseSchema: Schema<DeleteReplicationTaskAssessmentRunResponse> =
  s.object<DeleteReplicationTaskAssessmentRunResponse>(
    {
      replicationTaskAssessmentRun: s.optional(s.lazy(() => replicationTaskAssessmentRunSchema)),
      _keysMap: {
        replicationTaskAssessmentRun: "ReplicationTaskAssessmentRun",
      },
    },
    { additionalProperties: s.json() },
  );
