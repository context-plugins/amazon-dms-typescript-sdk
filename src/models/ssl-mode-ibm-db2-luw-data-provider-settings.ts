import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The SSL mode used to connect to the DB2 LUW data provider. The default value is none. Valid
 * Values: none and verify-ca.
 */
export const SslModeIbmDb2LuwDataProviderSettings = {
  None: "none",
  Require: "require",
  VerifyCa: "verify-ca",
  VerifyFull: "verify-full",
} as const;
export type SslModeIbmDb2LuwDataProviderSettings =
  | (typeof SslModeIbmDb2LuwDataProviderSettings)[keyof typeof SslModeIbmDb2LuwDataProviderSettings]
  | (string & {});

export const sslModeIbmDb2LuwDataProviderSettingsSchema: EnumSchema<SslModeIbmDb2LuwDataProviderSettings> =
  s.enumOf<SslModeIbmDb2LuwDataProviderSettings>(SslModeIbmDb2LuwDataProviderSettings);
