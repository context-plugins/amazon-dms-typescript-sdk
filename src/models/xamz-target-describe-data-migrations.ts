import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeDataMigrations = {
  AmazonDmSv20160101DescribeDataMigrations: "AmazonDMSv20160101.DescribeDataMigrations",
} as const;
export type XAmzTargetDescribeDataMigrations =
  | (typeof XAmzTargetDescribeDataMigrations)[keyof typeof XAmzTargetDescribeDataMigrations]
  | (string & {});

export const xAmzTargetDescribeDataMigrationsSchema: EnumSchema<XAmzTargetDescribeDataMigrations> =
  s.enumOf<XAmzTargetDescribeDataMigrations>(XAmzTargetDescribeDataMigrations);
