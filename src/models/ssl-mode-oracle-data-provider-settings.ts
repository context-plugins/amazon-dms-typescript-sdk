import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The SSL mode used to connect to the Oracle data provider. The default value is none. */
export const SslModeOracleDataProviderSettings = {
  None: "none",
  Require: "require",
  VerifyCa: "verify-ca",
  VerifyFull: "verify-full",
} as const;
export type SslModeOracleDataProviderSettings =
  | (typeof SslModeOracleDataProviderSettings)[keyof typeof SslModeOracleDataProviderSettings]
  | (string & {});

export const sslModeOracleDataProviderSettingsSchema: EnumSchema<SslModeOracleDataProviderSettings> =
  s.enumOf<SslModeOracleDataProviderSettings>(SslModeOracleDataProviderSettings);
