import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { certificateSchema, type Certificate } from "./certificate.js";

export type DescribeCertificatesResponse = {
  /** The pagination token. */
  marker?: string;
  /** The Secure Sockets Layer (SSL) certificates associated with the replication instance. */
  certificates?: Certificate[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeCertificatesResponseSchema: Schema<DescribeCertificatesResponse> =
  s.object<DescribeCertificatesResponse>(
    {
      marker: s.optional(s.string()),
      certificates: s.optional(s.array(s.lazy(() => certificateSchema))),
      _keysMap: {
        marker: "Marker",
        certificates: "Certificates",
      },
    },
    { additionalProperties: s.json() },
  );
