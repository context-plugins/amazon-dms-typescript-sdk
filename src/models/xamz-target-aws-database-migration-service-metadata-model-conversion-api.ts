import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsDatabaseMigrationServiceMetadataModelConversionApi = {
  AmazonDmSv20160101CancelMetadataModelConversion: "AmazonDMSv20160101.CancelMetadataModelConversion",
} as const;
export type XAmzTargetAwsDatabaseMigrationServiceMetadataModelConversionApi =
  | (typeof XAmzTargetAwsDatabaseMigrationServiceMetadataModelConversionApi)[keyof typeof XAmzTargetAwsDatabaseMigrationServiceMetadataModelConversionApi]
  | (string & {});

export const xAmzTargetAwsDatabaseMigrationServiceMetadataModelConversionApiSchema: EnumSchema<XAmzTargetAwsDatabaseMigrationServiceMetadataModelConversionApi> =
  s.enumOf<XAmzTargetAwsDatabaseMigrationServiceMetadataModelConversionApi>(
    XAmzTargetAwsDatabaseMigrationServiceMetadataModelConversionApi,
  );
