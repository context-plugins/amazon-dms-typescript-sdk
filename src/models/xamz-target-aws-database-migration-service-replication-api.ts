import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsDatabaseMigrationServiceReplicationApi = {
  AmazonDmSv20160101DescribeReplications: "AmazonDMSv20160101.DescribeReplications",
} as const;
export type XAmzTargetAwsDatabaseMigrationServiceReplicationApi =
  | (typeof XAmzTargetAwsDatabaseMigrationServiceReplicationApi)[keyof typeof XAmzTargetAwsDatabaseMigrationServiceReplicationApi]
  | (string & {});

export const xAmzTargetAwsDatabaseMigrationServiceReplicationApiSchema: EnumSchema<XAmzTargetAwsDatabaseMigrationServiceReplicationApi> =
  s.enumOf<XAmzTargetAwsDatabaseMigrationServiceReplicationApi>(
    XAmzTargetAwsDatabaseMigrationServiceReplicationApi,
  );
