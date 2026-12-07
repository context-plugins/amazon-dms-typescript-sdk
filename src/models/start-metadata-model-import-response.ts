import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartMetadataModelImportResponse = {
  /** The identifier for the import request. */
  requestIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startMetadataModelImportResponseSchema: Schema<StartMetadataModelImportResponse> =
  s.object<StartMetadataModelImportResponse>(
    {
      requestIdentifier: s.optional(s.string()),
      _keysMap: {
        requestIdentifier: "RequestIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
