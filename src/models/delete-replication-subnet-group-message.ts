import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteReplicationSubnetGroupMessage = {
  /** The subnet group name of the replication instance. */
  replicationSubnetGroupIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteReplicationSubnetGroupMessageSchema: Schema<DeleteReplicationSubnetGroupMessage> =
  s.object<DeleteReplicationSubnetGroupMessage>(
    {
      replicationSubnetGroupIdentifier: s.string(),
      _keysMap: {
        replicationSubnetGroupIdentifier: "ReplicationSubnetGroupIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
