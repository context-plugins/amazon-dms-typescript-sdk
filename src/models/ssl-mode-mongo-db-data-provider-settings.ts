import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The SSL mode used to connect to the MongoDB data provider. The default value is none. */
export const SslModeMongoDbDataProviderSettings = {
  None: "none",
  Require: "require",
  VerifyCa: "verify-ca",
  VerifyFull: "verify-full",
} as const;
export type SslModeMongoDbDataProviderSettings =
  | (typeof SslModeMongoDbDataProviderSettings)[keyof typeof SslModeMongoDbDataProviderSettings]
  | (string & {});

export const sslModeMongoDbDataProviderSettingsSchema: EnumSchema<SslModeMongoDbDataProviderSettings> =
  s.enumOf<SslModeMongoDbDataProviderSettings>(SslModeMongoDbDataProviderSettings);
