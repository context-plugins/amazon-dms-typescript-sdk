import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeReplicationInstances = {
  AmazonDmSv20160101DescribeReplicationInstances: "AmazonDMSv20160101.DescribeReplicationInstances",
} as const;
export type XAmzTargetDescribeReplicationInstances =
  | (typeof XAmzTargetDescribeReplicationInstances)[keyof typeof XAmzTargetDescribeReplicationInstances]
  | (string & {});

export const xAmzTargetDescribeReplicationInstancesSchema: EnumSchema<XAmzTargetDescribeReplicationInstances> =
  s.enumOf<XAmzTargetDescribeReplicationInstances>(XAmzTargetDescribeReplicationInstances);
