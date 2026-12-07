import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteCollectorRequest = {
  /** The reference ID of the Fleet Advisor collector to delete. */
  collectorReferencedId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteCollectorRequestSchema: Schema<DeleteCollectorRequest> = s.object<DeleteCollectorRequest>(
  {
    collectorReferencedId: s.string(),
    _keysMap: {
      collectorReferencedId: "CollectorReferencedId",
    },
  },
  { additionalProperties: s.json() },
);
