import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InvalidCertificateFault = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invalidCertificateFaultSchema: Schema<InvalidCertificateFault> =
  s.object<InvalidCertificateFault>(
    {
      message: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
