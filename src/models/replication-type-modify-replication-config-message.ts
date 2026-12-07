import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of replication. */
export const ReplicationTypeModifyReplicationConfigMessage = {
  FullLoad: "full-load",
  Cdc: "cdc",
  FullLoadAndCdc: "full-load-and-cdc",
} as const;
export type ReplicationTypeModifyReplicationConfigMessage =
  | (typeof ReplicationTypeModifyReplicationConfigMessage)[keyof typeof ReplicationTypeModifyReplicationConfigMessage]
  | (string & {});

export const replicationTypeModifyReplicationConfigMessageSchema: EnumSchema<ReplicationTypeModifyReplicationConfigMessage> =
  s.enumOf<ReplicationTypeModifyReplicationConfigMessage>(ReplicationTypeModifyReplicationConfigMessage);
