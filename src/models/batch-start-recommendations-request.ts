import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  startRecommendationsRequestEntrySchema,
  type StartRecommendationsRequestEntry,
} from "./start-recommendations-request-entry.js";

export type BatchStartRecommendationsRequest = {
  /**
   * Provides information about source databases to analyze. After this analysis, Fleet Advisor
   * recommends target engines for each source database.
   */
  data?: StartRecommendationsRequestEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchStartRecommendationsRequestSchema: Schema<BatchStartRecommendationsRequest> =
  s.object<BatchStartRecommendationsRequest>(
    {
      data: s.optional(s.array(s.lazy(() => startRecommendationsRequestEntrySchema))),
      _keysMap: {
        data: "Data",
      },
    },
    { additionalProperties: s.json() },
  );
