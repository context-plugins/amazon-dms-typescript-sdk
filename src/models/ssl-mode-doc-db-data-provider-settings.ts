import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The SSL mode used to connect to the DocumentDB data provider. The default value is none. */
export const SslModeDocDbDataProviderSettings = {
  None: "none",
  Require: "require",
  VerifyCa: "verify-ca",
  VerifyFull: "verify-full",
} as const;
export type SslModeDocDbDataProviderSettings =
  | (typeof SslModeDocDbDataProviderSettings)[keyof typeof SslModeDocDbDataProviderSettings]
  | (string & {});

export const sslModeDocDbDataProviderSettingsSchema: EnumSchema<SslModeDocDbDataProviderSettings> =
  s.enumOf<SslModeDocDbDataProviderSettings>(SslModeDocDbDataProviderSettings);
