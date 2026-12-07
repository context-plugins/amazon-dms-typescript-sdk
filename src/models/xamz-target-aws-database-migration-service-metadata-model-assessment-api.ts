import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsDatabaseMigrationServiceMetadataModelAssessmentApi = {
  AmazonDmSv20160101DescribeMetadataModelAssessments: "AmazonDMSv20160101.DescribeMetadataModelAssessments",
} as const;
export type XAmzTargetAwsDatabaseMigrationServiceMetadataModelAssessmentApi =
  | (typeof XAmzTargetAwsDatabaseMigrationServiceMetadataModelAssessmentApi)[keyof typeof XAmzTargetAwsDatabaseMigrationServiceMetadataModelAssessmentApi]
  | (string & {});

export const xAmzTargetAwsDatabaseMigrationServiceMetadataModelAssessmentApiSchema: EnumSchema<XAmzTargetAwsDatabaseMigrationServiceMetadataModelAssessmentApi> =
  s.enumOf<XAmzTargetAwsDatabaseMigrationServiceMetadataModelAssessmentApi>(
    XAmzTargetAwsDatabaseMigrationServiceMetadataModelAssessmentApi,
  );
