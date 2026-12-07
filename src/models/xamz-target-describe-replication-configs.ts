import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeReplicationConfigs = {
  AmazonDmSv20160101DescribeReplicationConfigs: "AmazonDMSv20160101.DescribeReplicationConfigs",
} as const;
export type XAmzTargetDescribeReplicationConfigs =
  | (typeof XAmzTargetDescribeReplicationConfigs)[keyof typeof XAmzTargetDescribeReplicationConfigs]
  | (string & {});

export const xAmzTargetDescribeReplicationConfigsSchema: EnumSchema<XAmzTargetDescribeReplicationConfigs> =
  s.enumOf<XAmzTargetDescribeReplicationConfigs>(XAmzTargetDescribeReplicationConfigs);
