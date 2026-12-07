import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartMetadataModelConversionResponse = {
  /** The identifier for the conversion request. */
  requestIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startMetadataModelConversionResponseSchema: Schema<StartMetadataModelConversionResponse> =
  s.object<StartMetadataModelConversionResponse>(
    {
      requestIdentifier: s.optional(s.string()),
      _keysMap: {
        requestIdentifier: "RequestIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
