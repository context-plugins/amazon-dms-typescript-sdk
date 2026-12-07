import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the replication. */
export const ReplicationTypeReplicationConfig = {
  FullLoad: "full-load",
  Cdc: "cdc",
  FullLoadAndCdc: "full-load-and-cdc",
} as const;
export type ReplicationTypeReplicationConfig =
  | (typeof ReplicationTypeReplicationConfig)[keyof typeof ReplicationTypeReplicationConfig]
  | (string & {});

export const replicationTypeReplicationConfigSchema: EnumSchema<ReplicationTypeReplicationConfig> =
  s.enumOf<ReplicationTypeReplicationConfig>(ReplicationTypeReplicationConfig);
