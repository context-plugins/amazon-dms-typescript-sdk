import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of DMS Serverless replication to provision using this replication configuration.
 * Possible values: "full-load" "cdc" "full-load-and-cdc"
 */
export const ReplicationTypeAwsDatabaseMigrationServiceReplicationConfigApi = {
  FullLoad: "full-load",
  Cdc: "cdc",
  FullLoadAndCdc: "full-load-and-cdc",
} as const;
export type ReplicationTypeAwsDatabaseMigrationServiceReplicationConfigApi =
  | (typeof ReplicationTypeAwsDatabaseMigrationServiceReplicationConfigApi)[keyof typeof ReplicationTypeAwsDatabaseMigrationServiceReplicationConfigApi]
  | (string & {});

export const replicationTypeAwsDatabaseMigrationServiceReplicationConfigApiSchema: EnumSchema<ReplicationTypeAwsDatabaseMigrationServiceReplicationConfigApi> =
  s.enumOf<ReplicationTypeAwsDatabaseMigrationServiceReplicationConfigApi>(
    ReplicationTypeAwsDatabaseMigrationServiceReplicationConfigApi,
  );
