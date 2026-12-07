import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The SSL mode used to connect to the SAP ASE data provider. The default value is none. */
export const SslModeSybaseAseDataProviderSettings = {
  None: "none",
  Require: "require",
  VerifyCa: "verify-ca",
  VerifyFull: "verify-full",
} as const;
export type SslModeSybaseAseDataProviderSettings =
  | (typeof SslModeSybaseAseDataProviderSettings)[keyof typeof SslModeSybaseAseDataProviderSettings]
  | (string & {});

export const sslModeSybaseAseDataProviderSettingsSchema: EnumSchema<SslModeSybaseAseDataProviderSettings> =
  s.enumOf<SslModeSybaseAseDataProviderSettings>(SslModeSybaseAseDataProviderSettings);
