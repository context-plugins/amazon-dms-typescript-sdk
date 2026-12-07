import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StopReplicationMessage = {
  /** The Amazon Resource Name of the replication to stop. */
  replicationConfigArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stopReplicationMessageSchema: Schema<StopReplicationMessage> = s.object<StopReplicationMessage>(
  {
    replicationConfigArn: s.string(),
    _keysMap: {
      replicationConfigArn: "ReplicationConfigArn",
    },
  },
  { additionalProperties: s.json() },
);
