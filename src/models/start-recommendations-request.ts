import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recommendationSettingsSchema, type RecommendationSettings } from "./recommendation-settings.js";

export type StartRecommendationsRequest = {
  /** The identifier of the source database to analyze and provide recommendations for. */
  databaseId: string;
  settings: RecommendationSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startRecommendationsRequestSchema: Schema<StartRecommendationsRequest> =
  s.object<StartRecommendationsRequest>(
    {
      databaseId: s.string(),
      settings: recommendationSettingsSchema,
      _keysMap: {
        databaseId: "DatabaseId",
        settings: "Settings",
      },
    },
    { additionalProperties: s.json() },
  );
