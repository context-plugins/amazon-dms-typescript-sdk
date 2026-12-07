import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReloadReplicationTablesResponse = {
  /** The Amazon Resource Name of the replication config for which to reload tables. */
  replicationConfigArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reloadReplicationTablesResponseSchema: Schema<ReloadReplicationTablesResponse> =
  s.object<ReloadReplicationTablesResponse>(
    {
      replicationConfigArn: s.optional(s.string()),
      _keysMap: {
        replicationConfigArn: "ReplicationConfigArn",
      },
    },
    { additionalProperties: s.json() },
  );
