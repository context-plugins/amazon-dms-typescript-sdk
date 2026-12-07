import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsDatabaseMigrationServiceDataMigrationApi = {
  AmazonDmSv20160101CreateDataMigration: "AmazonDMSv20160101.CreateDataMigration",
} as const;
export type XAmzTargetAwsDatabaseMigrationServiceDataMigrationApi =
  | (typeof XAmzTargetAwsDatabaseMigrationServiceDataMigrationApi)[keyof typeof XAmzTargetAwsDatabaseMigrationServiceDataMigrationApi]
  | (string & {});

export const xAmzTargetAwsDatabaseMigrationServiceDataMigrationApiSchema: EnumSchema<XAmzTargetAwsDatabaseMigrationServiceDataMigrationApi> =
  s.enumOf<XAmzTargetAwsDatabaseMigrationServiceDataMigrationApi>(
    XAmzTargetAwsDatabaseMigrationServiceDataMigrationApi,
  );
