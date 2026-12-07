import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsDatabaseMigrationServiceMetadataModelCreationApi = {
  AmazonDmSv20160101CancelMetadataModelCreation: "AmazonDMSv20160101.CancelMetadataModelCreation",
} as const;
export type XAmzTargetAwsDatabaseMigrationServiceMetadataModelCreationApi =
  | (typeof XAmzTargetAwsDatabaseMigrationServiceMetadataModelCreationApi)[keyof typeof XAmzTargetAwsDatabaseMigrationServiceMetadataModelCreationApi]
  | (string & {});

export const xAmzTargetAwsDatabaseMigrationServiceMetadataModelCreationApiSchema: EnumSchema<XAmzTargetAwsDatabaseMigrationServiceMetadataModelCreationApi> =
  s.enumOf<XAmzTargetAwsDatabaseMigrationServiceMetadataModelCreationApi>(
    XAmzTargetAwsDatabaseMigrationServiceMetadataModelCreationApi,
  );
