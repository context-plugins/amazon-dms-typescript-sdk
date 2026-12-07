import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeMigrationProjects = {
  AmazonDmSv20160101DescribeMigrationProjects: "AmazonDMSv20160101.DescribeMigrationProjects",
} as const;
export type XAmzTargetDescribeMigrationProjects =
  | (typeof XAmzTargetDescribeMigrationProjects)[keyof typeof XAmzTargetDescribeMigrationProjects]
  | (string & {});

export const xAmzTargetDescribeMigrationProjectsSchema: EnumSchema<XAmzTargetDescribeMigrationProjects> =
  s.enumOf<XAmzTargetDescribeMigrationProjects>(XAmzTargetDescribeMigrationProjects);
