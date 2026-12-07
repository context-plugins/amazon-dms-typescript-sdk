import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { certificateSchema, type Certificate } from "./certificate.js";

export type DeleteCertificateResponse = {
  certificate?: Certificate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteCertificateResponseSchema: Schema<DeleteCertificateResponse> =
  s.object<DeleteCertificateResponse>(
    {
      certificate: s.optional(s.lazy(() => certificateSchema)),
      _keysMap: {
        certificate: "Certificate",
      },
    },
    { additionalProperties: s.json() },
  );
