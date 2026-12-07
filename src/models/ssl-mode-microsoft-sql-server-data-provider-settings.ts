import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The SSL mode used to connect to the Microsoft SQL Server data provider. The default value is
 * none.
 */
export const SslModeMicrosoftSqlServerDataProviderSettings = {
  None: "none",
  Require: "require",
  VerifyCa: "verify-ca",
  VerifyFull: "verify-full",
} as const;
export type SslModeMicrosoftSqlServerDataProviderSettings =
  | (typeof SslModeMicrosoftSqlServerDataProviderSettings)[keyof typeof SslModeMicrosoftSqlServerDataProviderSettings]
  | (string & {});

export const sslModeMicrosoftSqlServerDataProviderSettingsSchema: EnumSchema<SslModeMicrosoftSqlServerDataProviderSettings> =
  s.enumOf<SslModeMicrosoftSqlServerDataProviderSettings>(SslModeMicrosoftSqlServerDataProviderSettings);
