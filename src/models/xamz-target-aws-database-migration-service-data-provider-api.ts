import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsDatabaseMigrationServiceDataProviderApi = {
  AmazonDmSv20160101CreateDataProvider: "AmazonDMSv20160101.CreateDataProvider",
} as const;
export type XAmzTargetAwsDatabaseMigrationServiceDataProviderApi =
  | (typeof XAmzTargetAwsDatabaseMigrationServiceDataProviderApi)[keyof typeof XAmzTargetAwsDatabaseMigrationServiceDataProviderApi]
  | (string & {});

export const xAmzTargetAwsDatabaseMigrationServiceDataProviderApiSchema: EnumSchema<XAmzTargetAwsDatabaseMigrationServiceDataProviderApi> =
  s.enumOf<XAmzTargetAwsDatabaseMigrationServiceDataProviderApi>(
    XAmzTargetAwsDatabaseMigrationServiceDataProviderApi,
  );
