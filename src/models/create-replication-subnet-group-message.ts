import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateReplicationSubnetGroupMessage = {
  /**
   * The name for the replication subnet group. This value is stored as a lowercase string.
   * Constraints: Must contain no more than 255 alphanumeric characters, periods, underscores, or
   * hyphens. Must not be "default". Example: mySubnetgroup
   */
  replicationSubnetGroupIdentifier: string;
  /**
   * The description for the subnet group. Constraints: This parameter Must not contain
   * non-printable control characters.
   */
  replicationSubnetGroupDescription: string;
  /** Two or more subnet IDs to be assigned to the subnet group. */
  subnetIds: string[];
  /** One or more tags to be assigned to the subnet group. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createReplicationSubnetGroupMessageSchema: Schema<CreateReplicationSubnetGroupMessage> =
  s.object<CreateReplicationSubnetGroupMessage>(
    {
      replicationSubnetGroupIdentifier: s.string(),
      replicationSubnetGroupDescription: s.string(),
      subnetIds: s.array(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        replicationSubnetGroupIdentifier: "ReplicationSubnetGroupIdentifier",
        replicationSubnetGroupDescription: "ReplicationSubnetGroupDescription",
        subnetIds: "SubnetIds",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
