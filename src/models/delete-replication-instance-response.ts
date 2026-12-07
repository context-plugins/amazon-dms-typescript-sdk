import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { replicationInstanceSchema, type ReplicationInstance } from "./replication-instance.js";

export type DeleteReplicationInstanceResponse = {
  replicationInstance?: ReplicationInstance;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteReplicationInstanceResponseSchema: Schema<DeleteReplicationInstanceResponse> =
  s.object<DeleteReplicationInstanceResponse>(
    {
      replicationInstance: s.optional(s.lazy(() => replicationInstanceSchema)),
      _keysMap: {
        replicationInstance: "ReplicationInstance",
      },
    },
    { additionalProperties: s.json() },
  );
