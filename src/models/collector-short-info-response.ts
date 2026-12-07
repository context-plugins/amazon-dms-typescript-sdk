import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CollectorShortInfoResponse = {
  /** The reference ID of the Fleet Advisor collector. */
  collectorReferencedId?: string;
  /** The name of the Fleet Advisor collector. */
  collectorName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const collectorShortInfoResponseSchema: Schema<CollectorShortInfoResponse> =
  s.object<CollectorShortInfoResponse>(
    {
      collectorReferencedId: s.optional(s.string()),
      collectorName: s.optional(s.string()),
      _keysMap: {
        collectorReferencedId: "CollectorReferencedId",
        collectorName: "CollectorName",
      },
    },
    { additionalProperties: s.json() },
  );
