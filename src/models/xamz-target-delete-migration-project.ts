import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteMigrationProject = {
  AmazonDmSv20160101DeleteMigrationProject: "AmazonDMSv20160101.DeleteMigrationProject",
} as const;
export type XAmzTargetDeleteMigrationProject =
  | (typeof XAmzTargetDeleteMigrationProject)[keyof typeof XAmzTargetDeleteMigrationProject]
  | (string & {});

export const xAmzTargetDeleteMigrationProjectSchema: EnumSchema<XAmzTargetDeleteMigrationProject> =
  s.enumOf<XAmzTargetDeleteMigrationProject>(XAmzTargetDeleteMigrationProject);
