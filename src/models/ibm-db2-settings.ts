import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IbmDb2Settings = {
  /** Database name for the endpoint. */
  databaseName?: string;
  /** Endpoint connection password. */
  password?: string;
  /** Endpoint TCP port. The default value is 50000. */
  port?: number;
  /** Fully qualified domain name of the endpoint. */
  serverName?: string;
  /** Enables ongoing replication (CDC) as a BOOLEAN value. The default is true. */
  setDataCaptureChanges?: boolean;
  /**
   * For ongoing replication (CDC), use CurrentLSN to specify a log sequence number (LSN) where you
   * want the replication to start.
   */
  currentLsn?: string;
  /** Maximum number of bytes per read, as a NUMBER value. The default is 64 KB. */
  maxKBytesPerRead?: number;
  /** Endpoint connection user name. */
  username?: string;
  /**
   * The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity
   * and grants the required permissions to access the value in SecretsManagerSecret. The role must
   * allow the iam:PassRole action. SecretsManagerSecret has the value of the Amazon Web Services
   * Secrets Manager secret that allows access to the Db2 LUW endpoint. You can specify one of two
   * sets of values for these permissions. You can specify the values for this setting and
   * SecretsManagerSecretId. Or you can specify clear-text values for UserName, Password,
   * ServerName, and Port. You can't specify both. For more
   */
  secretsManagerAccessRoleArn?: string;
  /**
   * The full ARN, partial ARN, or friendly name of the SecretsManagerSecret that contains the Db2
   * LUW endpoint connection details.
   */
  secretsManagerSecretId?: string;
  /**
   * The amount of time (in milliseconds) before DMS times out operations performed by DMS on the
   * Db2 target. The default value is 1200 (20 minutes).
   */
  loadTimeout?: number;
  /**
   * The size (in KB) of the in-memory file write buffer used when generating .csv files on the
   * local disk on the DMS replication instance. The default value is 1024 (1 MB).
   */
  writeBufferSize?: number;
  /** Specifies the maximum size (in KB) of .csv files used to transfer data to Db2 LUW. */
  maxFileSize?: number;
  /**
   * If true, DMS saves any .csv files to the Db2 LUW target that were used to replicate data. DMS
   * uses these files for analysis and troubleshooting. The default value is false.
   */
  keepCsvFiles?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ibmDb2SettingsSchema: Schema<IbmDb2Settings> = s.object<IbmDb2Settings>(
  {
    databaseName: s.optional(s.string()),
    password: s.optional(s.string()),
    port: s.optional(s.int()),
    serverName: s.optional(s.string()),
    setDataCaptureChanges: s.optional(s.boolean()),
    currentLsn: s.optional(s.string()),
    maxKBytesPerRead: s.optional(s.int()),
    username: s.optional(s.string()),
    secretsManagerAccessRoleArn: s.optional(s.string()),
    secretsManagerSecretId: s.optional(s.string()),
    loadTimeout: s.optional(s.int()),
    writeBufferSize: s.optional(s.int()),
    maxFileSize: s.optional(s.int()),
    keepCsvFiles: s.optional(s.boolean()),
    _keysMap: {
      databaseName: "DatabaseName",
      password: "Password",
      port: "Port",
      serverName: "ServerName",
      setDataCaptureChanges: "SetDataCaptureChanges",
      currentLsn: "CurrentLsn",
      maxKBytesPerRead: "MaxKBytesPerRead",
      username: "Username",
      secretsManagerAccessRoleArn: "SecretsManagerAccessRoleArn",
      secretsManagerSecretId: "SecretsManagerSecretId",
      loadTimeout: "LoadTimeout",
      writeBufferSize: "WriteBufferSize",
      maxFileSize: "MaxFileSize",
      keepCsvFiles: "KeepCsvFiles",
    },
  },
  { additionalProperties: s.json() },
);
