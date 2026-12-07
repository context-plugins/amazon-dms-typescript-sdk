import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { replicationSchema, type Replication } from "./replication.js";

export type StartReplicationResponse = {
  replication?: Replication;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startReplicationResponseSchema: Schema<StartReplicationResponse> =
  s.object<StartReplicationResponse>(
    {
      replication: s.optional(s.lazy(() => replicationSchema)),
      _keysMap: {
        replication: "Replication",
      },
    },
    { additionalProperties: s.json() },
  );
