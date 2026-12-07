import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recommendationSettingsSchema, type RecommendationSettings } from "./recommendation-settings.js";

export type StartRecommendationsRequestEntry = {
  /** The identifier of the source database. */
  databaseId: string;
  settings: RecommendationSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startRecommendationsRequestEntrySchema: Schema<StartRecommendationsRequestEntry> =
  s.object<StartRecommendationsRequestEntry>(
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
