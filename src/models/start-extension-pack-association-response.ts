import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartExtensionPackAssociationResponse = {
  /** The identifier for the installation request. */
  requestIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startExtensionPackAssociationResponseSchema: Schema<StartExtensionPackAssociationResponse> =
  s.object<StartExtensionPackAssociationResponse>(
    {
      requestIdentifier: s.optional(s.string()),
      _keysMap: {
        requestIdentifier: "RequestIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
