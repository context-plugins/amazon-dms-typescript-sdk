import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetModifyMigrationProject = {
  AmazonDmSv20160101ModifyMigrationProject: "AmazonDMSv20160101.ModifyMigrationProject",
} as const;
export type XAmzTargetModifyMigrationProject =
  | (typeof XAmzTargetModifyMigrationProject)[keyof typeof XAmzTargetModifyMigrationProject]
  | (string & {});

export const xAmzTargetModifyMigrationProjectSchema: EnumSchema<XAmzTargetModifyMigrationProject> =
  s.enumOf<XAmzTargetModifyMigrationProject>(XAmzTargetModifyMigrationProject);
