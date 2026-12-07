import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MoveReplicationTaskMessage = {
  /** The Amazon Resource Name (ARN) of the task that you want to move. */
  replicationTaskArn: string;
  /** The ARN of the replication instance where you want to move the task to. */
  targetReplicationInstanceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const moveReplicationTaskMessageSchema: Schema<MoveReplicationTaskMessage> =
  s.object<MoveReplicationTaskMessage>(
    {
      replicationTaskArn: s.string(),
      targetReplicationInstanceArn: s.string(),
      _keysMap: {
        replicationTaskArn: "ReplicationTaskArn",
        targetReplicationInstanceArn: "TargetReplicationInstanceArn",
      },
    },
    { additionalProperties: s.json() },
  );
