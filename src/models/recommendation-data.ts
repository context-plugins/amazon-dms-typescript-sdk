import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rdsRecommendationSchema, type RdsRecommendation } from "./rds-recommendation.js";

export type RecommendationData = {
  rdsEngine?: RdsRecommendation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommendationDataSchema: Schema<RecommendationData> = s.object<RecommendationData>(
  {
    rdsEngine: s.optional(s.lazy(() => rdsRecommendationSchema)),
    _keysMap: {
      rdsEngine: "RdsEngine",
    },
  },
  { additionalProperties: s.json() },
);
