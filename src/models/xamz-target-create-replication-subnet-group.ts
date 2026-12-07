import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateReplicationSubnetGroup = {
  AmazonDmSv20160101CreateReplicationSubnetGroup: "AmazonDMSv20160101.CreateReplicationSubnetGroup",
} as const;
export type XAmzTargetCreateReplicationSubnetGroup =
  | (typeof XAmzTargetCreateReplicationSubnetGroup)[keyof typeof XAmzTargetCreateReplicationSubnetGroup]
  | (string & {});

export const xAmzTargetCreateReplicationSubnetGroupSchema: EnumSchema<XAmzTargetCreateReplicationSubnetGroup> =
  s.enumOf<XAmzTargetCreateReplicationSubnetGroup>(XAmzTargetCreateReplicationSubnetGroup);
