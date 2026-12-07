import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteReplicationTaskAssessmentRunMessage = {
  /** Amazon Resource Name (ARN) of the premigration assessment run to be deleted. */
  replicationTaskAssessmentRunArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteReplicationTaskAssessmentRunMessageSchema: Schema<DeleteReplicationTaskAssessmentRunMessage> =
  s.object<DeleteReplicationTaskAssessmentRunMessage>(
    {
      replicationTaskAssessmentRunArn: s.string(),
      _keysMap: {
        replicationTaskAssessmentRunArn: "ReplicationTaskAssessmentRunArn",
      },
    },
    { additionalProperties: s.json() },
  );
