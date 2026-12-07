import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartDataMigration = {
  AmazonDmSv20160101StartDataMigration: "AmazonDMSv20160101.StartDataMigration",
} as const;
export type XAmzTargetStartDataMigration =
  | (typeof XAmzTargetStartDataMigration)[keyof typeof XAmzTargetStartDataMigration]
  | (string & {});

export const xAmzTargetStartDataMigrationSchema: EnumSchema<XAmzTargetStartDataMigration> =
  s.enumOf<XAmzTargetStartDataMigration>(XAmzTargetStartDataMigration);
