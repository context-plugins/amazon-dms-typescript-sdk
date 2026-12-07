import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStopDataMigration = {
  AmazonDmSv20160101StopDataMigration: "AmazonDMSv20160101.StopDataMigration",
} as const;
export type XAmzTargetStopDataMigration =
  | (typeof XAmzTargetStopDataMigration)[keyof typeof XAmzTargetStopDataMigration]
  | (string & {});

export const xAmzTargetStopDataMigrationSchema: EnumSchema<XAmzTargetStopDataMigration> =
  s.enumOf<XAmzTargetStopDataMigration>(XAmzTargetStopDataMigration);
