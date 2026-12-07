import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sslModeMicrosoftSqlServerDataProviderSettingsSchema,
  type SslModeMicrosoftSqlServerDataProviderSettings,
} from "./ssl-mode-microsoft-sql-server-data-provider-settings.js";

export type MicrosoftSqlServerDataProviderSettings = {
  /** The name of the Microsoft SQL Server server. */
  serverName?: string;
  /** The port value for the Microsoft SQL Server data provider. */
  port?: number;
  /** The database name on the Microsoft SQL Server data provider. */
  databaseName?: string;
  /**
   * The SSL mode used to connect to the Microsoft SQL Server data provider. The default value is
   * none.
   */
  sslMode?: SslModeMicrosoftSqlServerDataProviderSettings;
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

export const microsoftSqlServerDataProviderSettingsSchema: Schema<MicrosoftSqlServerDataProviderSettings> =
  s.object<MicrosoftSqlServerDataProviderSettings>(
    {
      serverName: s.optional(s.string()),
      port: s.optional(s.int()),
      databaseName: s.optional(s.string()),
      sslMode: s.optional(s.lazy(() => sslModeMicrosoftSqlServerDataProviderSettingsSchema)),
      certificateArn: s.optional(s.string()),
      s3Path: s.optional(s.string()),
      s3AccessRoleArn: s.optional(s.string()),
      _keysMap: {
        serverName: "ServerName",
        port: "Port",
        databaseName: "DatabaseName",
        sslMode: "SslMode",
        certificateArn: "CertificateArn",
        s3Path: "S3Path",
        s3AccessRoleArn: "S3AccessRoleArn",
      },
    },
    { additionalProperties: s.json() },
  );
