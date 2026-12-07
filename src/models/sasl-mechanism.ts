import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * For SASL/SSL authentication, DMS supports the SCRAM-SHA-512 mechanism by default. DMS versions
 * 3.5.0 and later also support the PLAIN mechanism. To use the PLAIN mechanism, set this parameter
 * to PLAIN.
 */
export const SaslMechanism = {
  ScramSha512: "scram-sha-512",
  Plain: "plain",
} as const;
export type SaslMechanism = (typeof SaslMechanism)[keyof typeof SaslMechanism] | (string & {});

export const saslMechanismSchema: EnumSchema<SaslMechanism> = s.enumOf<SaslMechanism>(SaslMechanism);
