import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { replicationTaskSchema, type ReplicationTask } from "./replication-task.js";

export type StartReplicationTaskAssessmentResponse = {
  replicationTask?: ReplicationTask;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startReplicationTaskAssessmentResponseSchema: Schema<StartReplicationTaskAssessmentResponse> =
  s.object<StartReplicationTaskAssessmentResponse>(
    {
      replicationTask: s.optional(s.lazy(() => replicationTaskSchema)),
      _keysMap: {
        replicationTask: "ReplicationTask",
      },
    },
    { additionalProperties: s.json() },
  );
