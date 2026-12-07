import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sslModeSybaseAseDataProviderSettingsSchema,
  type SslModeSybaseAseDataProviderSettings,
} from "./ssl-mode-sybase-ase-data-provider-settings.js";

export type SybaseAseDataProviderSettings = {
  /** The name of the SAP ASE server. */
  serverName?: string;
  /** The port value for the SAP ASE data provider. */
  port?: number;
  /** The database name on the SAP ASE data provider. */
  databaseName?: string;
  /** The SSL mode used to connect to the SAP ASE data provider. The default value is none. */
  sslMode?: SslModeSybaseAseDataProviderSettings;
  /**
   * Specifies whether to encrypt the password when connecting to the Sybase ASE database. When set
   * to true, the connection password is encrypted during transmission. Default is true.
   */
  encryptPassword?: boolean;
  /** The Amazon Resource Name (ARN) of the certificate used for SSL connection. */
  certificateArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sybaseAseDataProviderSettingsSchema: Schema<SybaseAseDataProviderSettings> =
  s.object<SybaseAseDataProviderSettings>(
    {
      serverName: s.optional(s.string()),
      port: s.optional(s.int()),
      databaseName: s.optional(s.string()),
      sslMode: s.optional(s.lazy(() => sslModeSybaseAseDataProviderSettingsSchema)),
      encryptPassword: s.optional(s.boolean()),
      certificateArn: s.optional(s.string()),
      _keysMap: {
        serverName: "ServerName",
        port: "Port",
        databaseName: "DatabaseName",
        sslMode: "SslMode",
        encryptPassword: "EncryptPassword",
        certificateArn: "CertificateArn",
      },
    },
    { additionalProperties: s.json() },
  );
