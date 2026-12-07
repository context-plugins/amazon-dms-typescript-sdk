import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeOrderableReplicationInstances = {
  AmazonDmSv20160101DescribeOrderableReplicationInstances:
    "AmazonDMSv20160101.DescribeOrderableReplicationInstances",
} as const;
export type XAmzTargetDescribeOrderableReplicationInstances =
  | (typeof XAmzTargetDescribeOrderableReplicationInstances)[keyof typeof XAmzTargetDescribeOrderableReplicationInstances]
  | (string & {});

export const xAmzTargetDescribeOrderableReplicationInstancesSchema: EnumSchema<XAmzTargetDescribeOrderableReplicationInstances> =
  s.enumOf<XAmzTargetDescribeOrderableReplicationInstances>(XAmzTargetDescribeOrderableReplicationInstances);
