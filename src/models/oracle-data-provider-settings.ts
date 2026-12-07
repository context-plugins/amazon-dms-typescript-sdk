import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sslModeOracleDataProviderSettingsSchema,
  type SslModeOracleDataProviderSettings,
} from "./ssl-mode-oracle-data-provider-settings.js";

export type OracleDataProviderSettings = {
  /** The name of the Oracle server. */
  serverName?: string;
  /** The port value for the Oracle data provider. */
  port?: number;
  /** The database name on the Oracle data provider. */
  databaseName?: string;
  /** The SSL mode used to connect to the Oracle data provider. The default value is none. */
  sslMode?: SslModeOracleDataProviderSettings;
  /** The Amazon Resource Name (ARN) of the certificate used for SSL connection. */
  certificateArn?: string;
  /**
   * The address of your Oracle Automatic Storage Management (ASM) server. You can set this value
   * from the asm_server value. You set asm_server as part of the extra connection attribute string
   * to access an Oracle server with Binary Reader that uses ASM. For more information, see
   * Configuration for change data capture (CDC) on an Oracle source database.
   */
  asmServer?: string;
  /**
   * The identifier of the secret in Secrets Manager that contains the Oracle ASM connection
   * details. Required only if your data provider uses the Oracle ASM server.
   */
  secretsManagerOracleAsmSecretId?: string;
  /**
   * The ARN of the IAM role that provides access to the secret in Secrets Manager that contains the
   * Oracle ASM connection details.
   */
  secretsManagerOracleAsmAccessRoleArn?: string;
  /**
   * The identifier of the secret in Secrets Manager that contains the transparent data encryption
   * (TDE) password. DMS requires this password to access Oracle redo logs encrypted by TDE using
   * Binary Reader.
   */
  secretsManagerSecurityDbEncryptionSecretId?: string;
  /**
   * The ARN of the IAM role that provides access to the secret in Secrets Manager that contains the
   * TDE password.
   */
  secretsManagerSecurityDbEncryptionAccessRoleArn?: string;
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

export const oracleDataProviderSettingsSchema: Schema<OracleDataProviderSettings> =
  s.object<OracleDataProviderSettings>(
    {
      serverName: s.optional(s.string()),
      port: s.optional(s.int()),
      databaseName: s.optional(s.string()),
      sslMode: s.optional(s.lazy(() => sslModeOracleDataProviderSettingsSchema)),
      certificateArn: s.optional(s.string()),
      asmServer: s.optional(s.string()),
      secretsManagerOracleAsmSecretId: s.optional(s.string()),
      secretsManagerOracleAsmAccessRoleArn: s.optional(s.string()),
      secretsManagerSecurityDbEncryptionSecretId: s.optional(s.string()),
      secretsManagerSecurityDbEncryptionAccessRoleArn: s.optional(s.string()),
      s3Path: s.optional(s.string()),
      s3AccessRoleArn: s.optional(s.string()),
      _keysMap: {
        serverName: "ServerName",
        port: "Port",
        databaseName: "DatabaseName",
        sslMode: "SslMode",
        certificateArn: "CertificateArn",
        asmServer: "AsmServer",
        secretsManagerOracleAsmSecretId: "SecretsManagerOracleAsmSecretId",
        secretsManagerOracleAsmAccessRoleArn: "SecretsManagerOracleAsmAccessRoleArn",
        secretsManagerSecurityDbEncryptionSecretId: "SecretsManagerSecurityDbEncryptionSecretId",
        secretsManagerSecurityDbEncryptionAccessRoleArn: "SecretsManagerSecurityDbEncryptionAccessRoleArn",
        s3Path: "S3Path",
        s3AccessRoleArn: "S3AccessRoleArn",
      },
    },
    { additionalProperties: s.json() },
  );
