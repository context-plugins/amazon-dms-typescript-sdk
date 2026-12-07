import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReloadTablesResponse = {
  /** The Amazon Resource Name (ARN) of the replication task. */
  replicationTaskArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reloadTablesResponseSchema: Schema<ReloadTablesResponse> = s.object<ReloadTablesResponse>(
  {
    replicationTaskArn: s.optional(s.string()),
    _keysMap: {
      replicationTaskArn: "ReplicationTaskArn",
    },
  },
  { additionalProperties: s.json() },
);
