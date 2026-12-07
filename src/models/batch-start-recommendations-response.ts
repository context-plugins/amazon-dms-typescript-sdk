import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  batchStartRecommendationsErrorEntrySchema,
  type BatchStartRecommendationsErrorEntry,
} from "./batch-start-recommendations-error-entry.js";

export type BatchStartRecommendationsResponse = {
  /** A list with error details about the analysis of each source database. */
  errorEntries?: BatchStartRecommendationsErrorEntry[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchStartRecommendationsResponseSchema: Schema<BatchStartRecommendationsResponse> =
  s.object<BatchStartRecommendationsResponse>(
    {
      errorEntries: s.optional(s.array(s.lazy(() => batchStartRecommendationsErrorEntrySchema))),
      _keysMap: {
        errorEntries: "ErrorEntries",
      },
    },
    { additionalProperties: s.json() },
  );
