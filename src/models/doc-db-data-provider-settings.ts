import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sslModeDocDbDataProviderSettingsSchema,
  type SslModeDocDbDataProviderSettings,
} from "./ssl-mode-doc-db-data-provider-settings.js";

export type DocDbDataProviderSettings = {
  /** The name of the source DocumentDB server. */
  serverName?: string;
  /** The port value for the DocumentDB data provider. */
  port?: number;
  /** The database name on the DocumentDB data provider. */
  databaseName?: string;
  /** The SSL mode used to connect to the DocumentDB data provider. The default value is none. */
  sslMode?: SslModeDocDbDataProviderSettings;
  /** The Amazon Resource Name (ARN) of the certificate used for SSL connection. */
  certificateArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const docDbDataProviderSettingsSchema: Schema<DocDbDataProviderSettings> =
  s.object<DocDbDataProviderSettings>(
    {
      serverName: s.optional(s.string()),
      port: s.optional(s.int()),
      databaseName: s.optional(s.string()),
      sslMode: s.optional(s.lazy(() => sslModeDocDbDataProviderSettingsSchema)),
      certificateArn: s.optional(s.string()),
      _keysMap: {
        serverName: "ServerName",
        port: "Port",
        databaseName: "DatabaseName",
        sslMode: "SslMode",
        certificateArn: "CertificateArn",
      },
    },
    { additionalProperties: s.json() },
  );
