import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsDatabaseMigrationServiceReplicationConfigApi = {
  AmazonDmSv20160101CreateReplicationConfig: "AmazonDMSv20160101.CreateReplicationConfig",
} as const;
export type XAmzTargetAwsDatabaseMigrationServiceReplicationConfigApi =
  | (typeof XAmzTargetAwsDatabaseMigrationServiceReplicationConfigApi)[keyof typeof XAmzTargetAwsDatabaseMigrationServiceReplicationConfigApi]
  | (string & {});

export const xAmzTargetAwsDatabaseMigrationServiceReplicationConfigApiSchema: EnumSchema<XAmzTargetAwsDatabaseMigrationServiceReplicationConfigApi> =
  s.enumOf<XAmzTargetAwsDatabaseMigrationServiceReplicationConfigApi>(
    XAmzTargetAwsDatabaseMigrationServiceReplicationConfigApi,
  );
