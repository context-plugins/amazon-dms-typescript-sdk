import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartMetadataModelAssessmentResponse = {
  /** The identifier for the assessment request. */
  requestIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startMetadataModelAssessmentResponseSchema: Schema<StartMetadataModelAssessmentResponse> =
  s.object<StartMetadataModelAssessmentResponse>(
    {
      requestIdentifier: s.optional(s.string()),
      _keysMap: {
        requestIdentifier: "RequestIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
