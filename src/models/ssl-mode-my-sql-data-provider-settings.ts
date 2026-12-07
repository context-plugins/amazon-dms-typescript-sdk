import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The SSL mode used to connect to the MySQL data provider. The default value is none. */
export const SslModeMySqlDataProviderSettings = {
  None: "none",
  Require: "require",
  VerifyCa: "verify-ca",
  VerifyFull: "verify-full",
} as const;
export type SslModeMySqlDataProviderSettings =
  | (typeof SslModeMySqlDataProviderSettings)[keyof typeof SslModeMySqlDataProviderSettings]
  | (string & {});

export const sslModeMySqlDataProviderSettingsSchema: EnumSchema<SslModeMySqlDataProviderSettings> =
  s.enumOf<SslModeMySqlDataProviderSettings>(SslModeMySqlDataProviderSettings);
