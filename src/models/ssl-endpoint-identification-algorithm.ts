import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Sets hostname verification for the certificate. This setting is supported in DMS version 3.5.1
 * and later.
 */
export const SslEndpointIdentificationAlgorithm = {
  None: "none",
  Https: "https",
} as const;
export type SslEndpointIdentificationAlgorithm =
  | (typeof SslEndpointIdentificationAlgorithm)[keyof typeof SslEndpointIdentificationAlgorithm]
  | (string & {});

export const sslEndpointIdentificationAlgorithmSchema: EnumSchema<SslEndpointIdentificationAlgorithm> =
  s.enumOf<SslEndpointIdentificationAlgorithm>(SslEndpointIdentificationAlgorithm);
