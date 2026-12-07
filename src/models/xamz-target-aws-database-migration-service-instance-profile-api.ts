import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsDatabaseMigrationServiceInstanceProfileApi = {
  AmazonDmSv20160101CreateInstanceProfile: "AmazonDMSv20160101.CreateInstanceProfile",
} as const;
export type XAmzTargetAwsDatabaseMigrationServiceInstanceProfileApi =
  | (typeof XAmzTargetAwsDatabaseMigrationServiceInstanceProfileApi)[keyof typeof XAmzTargetAwsDatabaseMigrationServiceInstanceProfileApi]
  | (string & {});

export const xAmzTargetAwsDatabaseMigrationServiceInstanceProfileApiSchema: EnumSchema<XAmzTargetAwsDatabaseMigrationServiceInstanceProfileApi> =
  s.enumOf<XAmzTargetAwsDatabaseMigrationServiceInstanceProfileApi>(
    XAmzTargetAwsDatabaseMigrationServiceInstanceProfileApi,
  );
