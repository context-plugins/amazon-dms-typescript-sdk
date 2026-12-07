import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeTableStatistics = {
  AmazonDmSv20160101DescribeTableStatistics: "AmazonDMSv20160101.DescribeTableStatistics",
} as const;
export type XAmzTargetDescribeTableStatistics =
  | (typeof XAmzTargetDescribeTableStatistics)[keyof typeof XAmzTargetDescribeTableStatistics]
  | (string & {});

export const xAmzTargetDescribeTableStatisticsSchema: EnumSchema<XAmzTargetDescribeTableStatistics> =
  s.enumOf<XAmzTargetDescribeTableStatistics>(XAmzTargetDescribeTableStatistics);
