import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ModifyReplicationSubnetGroupMessage = {
  /** The name of the replication instance subnet group. */
  replicationSubnetGroupIdentifier: string;
  /** A description for the replication instance subnet group. */
  replicationSubnetGroupDescription?: string;
  /** A list of subnet IDs. */
  subnetIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyReplicationSubnetGroupMessageSchema: Schema<ModifyReplicationSubnetGroupMessage> =
  s.object<ModifyReplicationSubnetGroupMessage>(
    {
      replicationSubnetGroupIdentifier: s.string(),
      replicationSubnetGroupDescription: s.optional(s.string()),
      subnetIds: s.array(s.string()),
      _keysMap: {
        replicationSubnetGroupIdentifier: "ReplicationSubnetGroupIdentifier",
        replicationSubnetGroupDescription: "ReplicationSubnetGroupDescription",
        subnetIds: "SubnetIds",
      },
    },
    { additionalProperties: s.json() },
  );
