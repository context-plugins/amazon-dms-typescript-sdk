import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartRecommendations = {
  AmazonDmSv20160101StartRecommendations: "AmazonDMSv20160101.StartRecommendations",
} as const;
export type XAmzTargetStartRecommendations =
  | (typeof XAmzTargetStartRecommendations)[keyof typeof XAmzTargetStartRecommendations]
  | (string & {});

export const xAmzTargetStartRecommendationsSchema: EnumSchema<XAmzTargetStartRecommendations> =
  s.enumOf<XAmzTargetStartRecommendations>(XAmzTargetStartRecommendations);
