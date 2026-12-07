import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sslModeMariaDbDataProviderSettingsSchema,
  type SslModeMariaDbDataProviderSettings,
} from "./ssl-mode-maria-db-data-provider-settings.js";

export type MariaDbDataProviderSettings = {
  /** The name of the MariaDB server. */
  serverName?: string;
  /** The port value for the MariaDB data provider */
  port?: number;
  /** The SSL mode used to connect to the MariaDB data provider. The default value is none. */
  sslMode?: SslModeMariaDbDataProviderSettings;
  /** The Amazon Resource Name (ARN) of the certificate used for SSL connection. */
  certificateArn?: string;
  /**
   * The path for the Amazon S3 bucket that the application uses for accessing the user-defined
   * schema.
   */
  s3Path?: string;
  /** The ARN for the role the application uses to access its Amazon S3 bucket. */
  s3AccessRoleArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mariaDbDataProviderSettingsSchema: Schema<MariaDbDataProviderSettings> =
  s.object<MariaDbDataProviderSettings>(
    {
      serverName: s.optional(s.string()),
      port: s.optional(s.int()),
      sslMode: s.optional(s.lazy(() => sslModeMariaDbDataProviderSettingsSchema)),
      certificateArn: s.optional(s.string()),
      s3Path: s.optional(s.string()),
      s3AccessRoleArn: s.optional(s.string()),
      _keysMap: {
        serverName: "ServerName",
        port: "Port",
        sslMode: "SslMode",
        certificateArn: "CertificateArn",
        s3Path: "S3Path",
        s3AccessRoleArn: "S3AccessRoleArn",
      },
    },
    { additionalProperties: s.json() },
  );
