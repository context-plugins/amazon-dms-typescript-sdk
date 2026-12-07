import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sslModeIbmDb2ZOsDataProviderSettingsSchema,
  type SslModeIbmDb2ZOsDataProviderSettings,
} from "./ssl-mode-ibm-db2-zos-data-provider-settings.js";

export type IbmDb2ZOsDataProviderSettings = {
  /** The name of the DB2 for z/OS server. */
  serverName?: string;
  /** The port value for the DB2 for z/OS data provider. */
  port?: number;
  /** The database name on the DB2 for z/OS data provider. */
  databaseName?: string;
  /**
   * The SSL mode used to connect to the DB2 for z/OS data provider. The default value is none.
   * Valid Values: none and verify-ca.
   */
  sslMode?: SslModeIbmDb2ZOsDataProviderSettings;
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

export const ibmDb2ZOsDataProviderSettingsSchema: Schema<IbmDb2ZOsDataProviderSettings> =
  s.object<IbmDb2ZOsDataProviderSettings>(
    {
      serverName: s.optional(s.string()),
      port: s.optional(s.int()),
      databaseName: s.optional(s.string()),
      sslMode: s.optional(s.lazy(() => sslModeIbmDb2ZOsDataProviderSettingsSchema)),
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
