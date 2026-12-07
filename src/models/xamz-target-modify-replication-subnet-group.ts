import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetModifyReplicationSubnetGroup = {
  AmazonDmSv20160101ModifyReplicationSubnetGroup: "AmazonDMSv20160101.ModifyReplicationSubnetGroup",
} as const;
export type XAmzTargetModifyReplicationSubnetGroup =
  | (typeof XAmzTargetModifyReplicationSubnetGroup)[keyof typeof XAmzTargetModifyReplicationSubnetGroup]
  | (string & {});

export const xAmzTargetModifyReplicationSubnetGroupSchema: EnumSchema<XAmzTargetModifyReplicationSubnetGroup> =
  s.enumOf<XAmzTargetModifyReplicationSubnetGroup>(XAmzTargetModifyReplicationSubnetGroup);
