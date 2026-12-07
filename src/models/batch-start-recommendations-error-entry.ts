import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BatchStartRecommendationsErrorEntry = {
  /** The identifier of the source database. */
  databaseId?: string;
  /** The information about the error. */
  message?: string;
  /** The code of an error that occurred during the analysis of the source database. */
  code?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const batchStartRecommendationsErrorEntrySchema: Schema<BatchStartRecommendationsErrorEntry> =
  s.object<BatchStartRecommendationsErrorEntry>(
    {
      databaseId: s.optional(s.string()),
      message: s.optional(s.string()),
      code: s.optional(s.string()),
      _keysMap: {
        databaseId: "DatabaseId",
        message: "Message",
        code: "Code",
      },
    },
    { additionalProperties: s.json() },
  );
