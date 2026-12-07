import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeReplicationTableStatistics = {
  AmazonDmSv20160101DescribeReplicationTableStatistics:
    "AmazonDMSv20160101.DescribeReplicationTableStatistics",
} as const;
export type XAmzTargetDescribeReplicationTableStatistics =
  | (typeof XAmzTargetDescribeReplicationTableStatistics)[keyof typeof XAmzTargetDescribeReplicationTableStatistics]
  | (string & {});

export const xAmzTargetDescribeReplicationTableStatisticsSchema: EnumSchema<XAmzTargetDescribeReplicationTableStatistics> =
  s.enumOf<XAmzTargetDescribeReplicationTableStatistics>(XAmzTargetDescribeReplicationTableStatistics);
