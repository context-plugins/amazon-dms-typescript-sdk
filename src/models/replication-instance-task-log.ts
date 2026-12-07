import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReplicationInstanceTaskLog = {
  /** The name of the replication task. */
  replicationTaskName?: string;
  /** The Amazon Resource Name (ARN) of the replication task. */
  replicationTaskArn?: string;
  /** The size, in bytes, of the replication task log. */
  replicationInstanceTaskLogSize?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicationInstanceTaskLogSchema: Schema<ReplicationInstanceTaskLog> =
  s.object<ReplicationInstanceTaskLog>(
    {
      replicationTaskName: s.optional(s.string()),
      replicationTaskArn: s.optional(s.string()),
      replicationInstanceTaskLogSize: s.optional(s.int()),
      _keysMap: {
        replicationTaskName: "ReplicationTaskName",
        replicationTaskArn: "ReplicationTaskArn",
        replicationInstanceTaskLogSize: "ReplicationInstanceTaskLogSize",
      },
    },
    { additionalProperties: s.json() },
  );
