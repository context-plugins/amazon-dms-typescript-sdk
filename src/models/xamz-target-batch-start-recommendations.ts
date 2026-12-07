import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetBatchStartRecommendations = {
  AmazonDmSv20160101BatchStartRecommendations: "AmazonDMSv20160101.BatchStartRecommendations",
} as const;
export type XAmzTargetBatchStartRecommendations =
  | (typeof XAmzTargetBatchStartRecommendations)[keyof typeof XAmzTargetBatchStartRecommendations]
  | (string & {});

export const xAmzTargetBatchStartRecommendationsSchema: EnumSchema<XAmzTargetBatchStartRecommendations> =
  s.enumOf<XAmzTargetBatchStartRecommendations>(XAmzTargetBatchStartRecommendations);
