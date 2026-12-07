import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartMetadataModelExportAsScriptResponse = {
  /** The identifier for the export request. */
  requestIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startMetadataModelExportAsScriptResponseSchema: Schema<StartMetadataModelExportAsScriptResponse> =
  s.object<StartMetadataModelExportAsScriptResponse>(
    {
      requestIdentifier: s.optional(s.string()),
      _keysMap: {
        requestIdentifier: "RequestIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
