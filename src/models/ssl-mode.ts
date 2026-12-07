import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The Secure Sockets Layer (SSL) mode to use for the SSL connection. The default is none */
export const SslMode = {
  None: "none",
  Require: "require",
  VerifyCa: "verify-ca",
  VerifyFull: "verify-full",
} as const;
export type SslMode = (typeof SslMode)[keyof typeof SslMode] | (string & {});

export const sslModeSchema: EnumSchema<SslMode> = s.enumOf<SslMode>(SslMode);
