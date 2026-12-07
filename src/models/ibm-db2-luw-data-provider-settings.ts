import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sslModeIbmDb2LuwDataProviderSettingsSchema,
  type SslModeIbmDb2LuwDataProviderSettings,
} from "./ssl-mode-ibm-db2-luw-data-provider-settings.js";

export type IbmDb2LuwDataProviderSettings = {
  /** The name of the DB2 LUW server. */
  serverName?: string;
  /** The port value for the DB2 LUW data provider. */
  port?: number;
  /** The database name on the DB2 LUW data provider. */
  databaseName?: string;
  /**
   * The SSL mode used to connect to the DB2 LUW data provider. The default value is none. Valid
   * Values: none and verify-ca.
   */
  sslMode?: SslModeIbmDb2LuwDataProviderSettings;
  /** The Amazon Resource Name (ARN) of the certificate used for SSL connection. */
  certificateArn?: string;
  /**
   * The encryption algorithm used for securing the connection to the IBM DB2 LUW database server.
   * You can provide an integer value corresponding to a specific encryption algorithm, or leave
   * this parameter empty to use the default behavior.
   */
  encryptionAlgorithm?: number;
  /**
   * The security mechanism used for authenticating the connection to the IBM DB2 LUW database
   * server. You can provide an integer value corresponding to a specific security mechanism, or
   * leave this parameter empty to use the default behavior.
   */
  securityMechanism?: number;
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

export const ibmDb2LuwDataProviderSettingsSchema: Schema<IbmDb2LuwDataProviderSettings> =
  s.object<IbmDb2LuwDataProviderSettings>(
    {
      serverName: s.optional(s.string()),
      port: s.optional(s.int()),
      databaseName: s.optional(s.string()),
      sslMode: s.optional(s.lazy(() => sslModeIbmDb2LuwDataProviderSettingsSchema)),
      certificateArn: s.optional(s.string()),
      encryptionAlgorithm: s.optional(s.int()),
      securityMechanism: s.optional(s.int()),
      s3Path: s.optional(s.string()),
      s3AccessRoleArn: s.optional(s.string()),
      _keysMap: {
        serverName: "ServerName",
        port: "Port",
        databaseName: "DatabaseName",
        sslMode: "SslMode",
        certificateArn: "CertificateArn",
        encryptionAlgorithm: "EncryptionAlgorithm",
        securityMechanism: "SecurityMechanism",
        s3Path: "S3Path",
        s3AccessRoleArn: "S3AccessRoleArn",
      },
    },
    { additionalProperties: s.json() },
  );
