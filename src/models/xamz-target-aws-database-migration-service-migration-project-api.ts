import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsDatabaseMigrationServiceMigrationProjectApi = {
  AmazonDmSv20160101CreateMigrationProject: "AmazonDMSv20160101.CreateMigrationProject",
} as const;
export type XAmzTargetAwsDatabaseMigrationServiceMigrationProjectApi =
  | (typeof XAmzTargetAwsDatabaseMigrationServiceMigrationProjectApi)[keyof typeof XAmzTargetAwsDatabaseMigrationServiceMigrationProjectApi]
  | (string & {});

export const xAmzTargetAwsDatabaseMigrationServiceMigrationProjectApiSchema: EnumSchema<XAmzTargetAwsDatabaseMigrationServiceMigrationProjectApi> =
  s.enumOf<XAmzTargetAwsDatabaseMigrationServiceMigrationProjectApi>(
    XAmzTargetAwsDatabaseMigrationServiceMigrationProjectApi,
  );
