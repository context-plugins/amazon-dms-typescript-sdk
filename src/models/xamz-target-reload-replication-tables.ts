import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetReloadReplicationTables = {
  AmazonDmSv20160101ReloadReplicationTables: "AmazonDMSv20160101.ReloadReplicationTables",
} as const;
export type XAmzTargetReloadReplicationTables =
  | (typeof XAmzTargetReloadReplicationTables)[keyof typeof XAmzTargetReloadReplicationTables]
  | (string & {});

export const xAmzTargetReloadReplicationTablesSchema: EnumSchema<XAmzTargetReloadReplicationTables> =
  s.enumOf<XAmzTargetReloadReplicationTables>(XAmzTargetReloadReplicationTables);
