import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteReplicationSubnetGroup = {
  AmazonDmSv20160101DeleteReplicationSubnetGroup: "AmazonDMSv20160101.DeleteReplicationSubnetGroup",
} as const;
export type XAmzTargetDeleteReplicationSubnetGroup =
  | (typeof XAmzTargetDeleteReplicationSubnetGroup)[keyof typeof XAmzTargetDeleteReplicationSubnetGroup]
  | (string & {});

export const xAmzTargetDeleteReplicationSubnetGroupSchema: EnumSchema<XAmzTargetDeleteReplicationSubnetGroup> =
  s.enumOf<XAmzTargetDeleteReplicationSubnetGroup>(XAmzTargetDeleteReplicationSubnetGroup);
