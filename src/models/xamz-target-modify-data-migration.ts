import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetModifyDataMigration = {
  AmazonDmSv20160101ModifyDataMigration: "AmazonDMSv20160101.ModifyDataMigration",
} as const;
export type XAmzTargetModifyDataMigration =
  | (typeof XAmzTargetModifyDataMigration)[keyof typeof XAmzTargetModifyDataMigration]
  | (string & {});

export const xAmzTargetModifyDataMigrationSchema: EnumSchema<XAmzTargetModifyDataMigration> =
  s.enumOf<XAmzTargetModifyDataMigration>(XAmzTargetModifyDataMigration);
