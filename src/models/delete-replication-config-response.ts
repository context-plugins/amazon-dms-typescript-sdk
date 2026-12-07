import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { replicationConfigSchema, type ReplicationConfig } from "./replication-config.js";

export type DeleteReplicationConfigResponse = {
  replicationConfig?: ReplicationConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteReplicationConfigResponseSchema: Schema<DeleteReplicationConfigResponse> =
  s.object<DeleteReplicationConfigResponse>(
    {
      replicationConfig: s.optional(s.lazy(() => replicationConfigSchema)),
      _keysMap: {
        replicationConfig: "ReplicationConfig",
      },
    },
    { additionalProperties: s.json() },
  );
