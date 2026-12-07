import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Set secure connection to a Kafka target endpoint using Transport Layer Security (TLS). Options
 * include ssl-encryption, ssl-authentication, and sasl-ssl. sasl-ssl requires SaslUsername and
 * SaslPassword.
 */
export const SecurityProtocol = {
  Plaintext: "plaintext",
  SslAuthentication: "ssl-authentication",
  SslEncryption: "ssl-encryption",
  SaslSsl: "sasl-ssl",
} as const;
export type SecurityProtocol = (typeof SecurityProtocol)[keyof typeof SecurityProtocol] | (string & {});

export const securityProtocolSchema: EnumSchema<SecurityProtocol> =
  s.enumOf<SecurityProtocol>(SecurityProtocol);
