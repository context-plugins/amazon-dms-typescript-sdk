import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KmsAccessDeniedFault = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kmsAccessDeniedFaultSchema: Schema<KmsAccessDeniedFault> = s.object<KmsAccessDeniedFault>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
