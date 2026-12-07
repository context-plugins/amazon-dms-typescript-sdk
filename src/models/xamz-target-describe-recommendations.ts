import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeRecommendations = {
  AmazonDmSv20160101DescribeRecommendations: "AmazonDMSv20160101.DescribeRecommendations",
} as const;
export type XAmzTargetDescribeRecommendations =
  | (typeof XAmzTargetDescribeRecommendations)[keyof typeof XAmzTargetDescribeRecommendations]
  | (string & {});

export const xAmzTargetDescribeRecommendationsSchema: EnumSchema<XAmzTargetDescribeRecommendations> =
  s.enumOf<XAmzTargetDescribeRecommendations>(XAmzTargetDescribeRecommendations);
