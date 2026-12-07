import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteReplicationInstanceMessage = {
  /** The Amazon Resource Name (ARN) of the replication instance to be deleted. */
  replicationInstanceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteReplicationInstanceMessageSchema: Schema<DeleteReplicationInstanceMessage> =
  s.object<DeleteReplicationInstanceMessage>(
    {
      replicationInstanceArn: s.string(),
      _keysMap: {
        replicationInstanceArn: "ReplicationInstanceArn",
      },
    },
    { additionalProperties: s.json() },
  );
