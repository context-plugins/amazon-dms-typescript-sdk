import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The SSL mode used to connect to the DB2 for z/OS data provider. The default value is none. Valid
 * Values: none and verify-ca.
 */
export const SslModeIbmDb2ZOsDataProviderSettings = {
  None: "none",
  Require: "require",
  VerifyCa: "verify-ca",
  VerifyFull: "verify-full",
} as const;
export type SslModeIbmDb2ZOsDataProviderSettings =
  | (typeof SslModeIbmDb2ZOsDataProviderSettings)[keyof typeof SslModeIbmDb2ZOsDataProviderSettings]
  | (string & {});

export const sslModeIbmDb2ZOsDataProviderSettingsSchema: EnumSchema<SslModeIbmDb2ZOsDataProviderSettings> =
  s.enumOf<SslModeIbmDb2ZOsDataProviderSettings>(SslModeIbmDb2ZOsDataProviderSettings);
