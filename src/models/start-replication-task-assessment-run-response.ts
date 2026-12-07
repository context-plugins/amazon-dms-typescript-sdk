import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  replicationTaskAssessmentRunSchema,
  type ReplicationTaskAssessmentRun,
} from "./replication-task-assessment-run.js";

export type StartReplicationTaskAssessmentRunResponse = {
  replicationTaskAssessmentRun?: ReplicationTaskAssessmentRun;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startReplicationTaskAssessmentRunResponseSchema: Schema<StartReplicationTaskAssessmentRunResponse> =
  s.object<StartReplicationTaskAssessmentRunResponse>(
    {
      replicationTaskAssessmentRun: s.optional(s.lazy(() => replicationTaskAssessmentRunSchema)),
      _keysMap: {
        replicationTaskAssessmentRun: "ReplicationTaskAssessmentRun",
      },
    },
    { additionalProperties: s.json() },
  );
