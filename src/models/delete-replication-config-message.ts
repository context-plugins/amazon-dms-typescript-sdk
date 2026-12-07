import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteReplicationConfigMessage = {
  /** The replication config to delete. */
  replicationConfigArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteReplicationConfigMessageSchema: Schema<DeleteReplicationConfigMessage> =
  s.object<DeleteReplicationConfigMessage>(
    {
      replicationConfigArn: s.string(),
      _keysMap: {
        replicationConfigArn: "ReplicationConfigArn",
      },
    },
    { additionalProperties: s.json() },
  );
