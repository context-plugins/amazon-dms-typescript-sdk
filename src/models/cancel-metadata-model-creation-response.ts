import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { schemaConversionRequestSchema, type SchemaConversionRequest } from "./schema-conversion-request.js";

export type CancelMetadataModelCreationResponse = {
  request?: SchemaConversionRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelMetadataModelCreationResponseSchema: Schema<CancelMetadataModelCreationResponse> =
  s.object<CancelMetadataModelCreationResponse>(
    {
      request: s.optional(s.lazy(() => schemaConversionRequestSchema)),
      _keysMap: {
        request: "Request",
      },
    },
    { additionalProperties: s.json() },
  );
