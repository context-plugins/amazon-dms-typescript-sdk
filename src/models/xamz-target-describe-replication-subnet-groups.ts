import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeReplicationSubnetGroups = {
  AmazonDmSv20160101DescribeReplicationSubnetGroups: "AmazonDMSv20160101.DescribeReplicationSubnetGroups",
} as const;
export type XAmzTargetDescribeReplicationSubnetGroups =
  | (typeof XAmzTargetDescribeReplicationSubnetGroups)[keyof typeof XAmzTargetDescribeReplicationSubnetGroups]
  | (string & {});

export const xAmzTargetDescribeReplicationSubnetGroupsSchema: EnumSchema<XAmzTargetDescribeReplicationSubnetGroups> =
  s.enumOf<XAmzTargetDescribeReplicationSubnetGroups>(XAmzTargetDescribeReplicationSubnetGroups);
