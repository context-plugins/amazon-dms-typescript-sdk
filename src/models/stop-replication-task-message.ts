import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StopReplicationTaskMessage = {
  /** The Amazon Resource Name(ARN) of the replication task to be stopped. */
  replicationTaskArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopReplicationTaskMessageSchema: Schema<StopReplicationTaskMessage> =
  s.object<StopReplicationTaskMessage>(
    {
      replicationTaskArn: s.string(),
      _keysMap: {
        replicationTaskArn: "ReplicationTaskArn",
      },
    },
    { additionalProperties: s.json() },
  );
