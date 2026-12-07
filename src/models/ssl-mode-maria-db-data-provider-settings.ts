import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The SSL mode used to connect to the MariaDB data provider. The default value is none. */
export const SslModeMariaDbDataProviderSettings = {
  None: "none",
  Require: "require",
  VerifyCa: "verify-ca",
  VerifyFull: "verify-full",
} as const;
export type SslModeMariaDbDataProviderSettings =
  | (typeof SslModeMariaDbDataProviderSettings)[keyof typeof SslModeMariaDbDataProviderSettings]
  | (string & {});

export const sslModeMariaDbDataProviderSettingsSchema: EnumSchema<SslModeMariaDbDataProviderSettings> =
  s.enumOf<SslModeMariaDbDataProviderSettings>(SslModeMariaDbDataProviderSettings);
