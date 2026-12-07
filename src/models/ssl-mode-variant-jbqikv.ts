import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The SSL mode used to connect to the endpoint. The default value is none. */
export const SslModeVariantJbqikv = {
  None: "none",
  Require: "require",
  VerifyCa: "verify-ca",
  VerifyFull: "verify-full",
} as const;
export type SslModeVariantJbqikv =
  | (typeof SslModeVariantJbqikv)[keyof typeof SslModeVariantJbqikv]
  | (string & {});

export const sslModeVariantJbqikvSchema: EnumSchema<SslModeVariantJbqikv> =
  s.enumOf<SslModeVariantJbqikv>(SslModeVariantJbqikv);
