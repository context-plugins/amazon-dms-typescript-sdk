import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { replicationSubnetGroupSchema, type ReplicationSubnetGroup } from "./replication-subnet-group.js";

export type ModifyReplicationSubnetGroupResponse = {
  replicationSubnetGroup?: ReplicationSubnetGroup;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyReplicationSubnetGroupResponseSchema: Schema<ModifyReplicationSubnetGroupResponse> =
  s.object<ModifyReplicationSubnetGroupResponse>(
    {
      replicationSubnetGroup: s.optional(s.lazy(() => replicationSubnetGroupSchema)),
      _keysMap: {
        replicationSubnetGroup: "ReplicationSubnetGroup",
      },
    },
    { additionalProperties: s.json() },
  );
