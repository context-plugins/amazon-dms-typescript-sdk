import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetReloadTables = {
  AmazonDmSv20160101ReloadTables: "AmazonDMSv20160101.ReloadTables",
} as const;
export type XAmzTargetReloadTables =
  | (typeof XAmzTargetReloadTables)[keyof typeof XAmzTargetReloadTables]
  | (string & {});

export const xAmzTargetReloadTablesSchema: EnumSchema<XAmzTargetReloadTables> =
  s.enumOf<XAmzTargetReloadTables>(XAmzTargetReloadTables);
