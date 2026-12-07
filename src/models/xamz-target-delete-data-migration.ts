import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteDataMigration = {
  AmazonDmSv20160101DeleteDataMigration: "AmazonDMSv20160101.DeleteDataMigration",
} as const;
export type XAmzTargetDeleteDataMigration =
  | (typeof XAmzTargetDeleteDataMigration)[keyof typeof XAmzTargetDeleteDataMigration]
  | (string & {});

export const xAmzTargetDeleteDataMigrationSchema: EnumSchema<XAmzTargetDeleteDataMigration> =
  s.enumOf<XAmzTargetDeleteDataMigration>(XAmzTargetDeleteDataMigration);
