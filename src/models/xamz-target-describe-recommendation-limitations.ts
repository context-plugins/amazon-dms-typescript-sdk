import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeRecommendationLimitations = {
  AmazonDmSv20160101DescribeRecommendationLimitations: "AmazonDMSv20160101.DescribeRecommendationLimitations",
} as const;
export type XAmzTargetDescribeRecommendationLimitations =
  | (typeof XAmzTargetDescribeRecommendationLimitations)[keyof typeof XAmzTargetDescribeRecommendationLimitations]
  | (string & {});

export const xAmzTargetDescribeRecommendationLimitationsSchema: EnumSchema<XAmzTargetDescribeRecommendationLimitations> =
  s.enumOf<XAmzTargetDescribeRecommendationLimitations>(XAmzTargetDescribeRecommendationLimitations);
