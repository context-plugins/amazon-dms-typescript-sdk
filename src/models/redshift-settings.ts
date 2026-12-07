import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  encryptionModeRedshiftSettingsSchema,
  type EncryptionModeRedshiftSettings,
} from "./encryption-mode-redshift-settings.js";

export type RedshiftSettings = {
  /**
   * A value that indicates to allow any date format, including invalid formats such as 00/00/00
   * 00:00:00, to be loaded without generating an error. You can choose true or false (the default).
   * This parameter applies only to TIMESTAMP and DATE columns. Always use ACCEPTANYDATE with the
   * DATEFORMAT parameter. If the date format for the data doesn't match the DATEFORMAT
   * specification, Amazon Redshift inserts a NULL value into that field.
   */
  acceptAnyDate?: boolean;
  /**
   * Code to run after connecting. This parameter should contain the code itself, not the name of a
   * file containing the code.
   */
  afterConnectScript?: string;
  /**
   * An S3 folder where the comma-separated-value (.csv) files are stored before being uploaded to
   * the target Redshift cluster. For full load mode, DMS converts source records into .csv files
   * and loads them to the BucketFolder/TableID path. DMS uses the Redshift COPY command to upload
   * the .csv files to the target table. The files are deleted once the COPY operation has finished.
   * For more information, see COPY in the Amazon Redshift Database Developer Guide. For
   * change-data-capture (CDC) mode, DMS creates a NetChanges table, and loads the .csv files to
   * this BucketFolder/NetChangesTableID path.
   */
  bucketFolder?: string;
  /**
   * The name of the intermediate S3 bucket used to store .csv files before uploading data to
   * Redshift.
   */
  bucketName?: string;
  /**
   * If Amazon Redshift is configured to support case sensitive schema names, set CaseSensitiveNames
   * to true. The default is false.
   */
  caseSensitiveNames?: boolean;
  /**
   * If you set CompUpdate to true Amazon Redshift applies automatic compression if the table is
   * empty. This applies even if the table columns already have encodings other than RAW. If you set
   * CompUpdate to false, automatic compression is disabled and existing column encodings aren't
   * changed. The default is true.
   */
  compUpdate?: boolean;
  /**
   * A value that sets the amount of time to wait (in milliseconds) before timing out, beginning
   * from when you initially establish a connection.
   */
  connectionTimeout?: number;
  /** The name of the Amazon Redshift data warehouse (service) that you are working with. */
  databaseName?: string;
  /**
   * The date format that you are using. Valid values are auto (case-sensitive), your date format
   * string enclosed in quotes, or NULL. If this parameter is left unset (NULL), it defaults to a
   * format of 'YYYY-MM-DD'. Using auto recognizes most strings, even some that aren't supported
   * when you use a date format string. If your date and time values use formats different from each
   * other, set this to auto.
   */
  dateFormat?: string;
  /**
   * A value that specifies whether DMS should migrate empty CHAR and VARCHAR fields as NULL. A
   * value of true sets empty CHAR and VARCHAR fields to null. The default is false.
   */
  emptyAsNull?: boolean;
  /**
   * The type of server-side encryption that you want to use for your data. This encryption type is
   * part of the endpoint settings or the extra connections attributes for Amazon S3. You can choose
   * either SSE_S3 (the default) or SSE_KMS. For the ModifyEndpoint operation, you can change the
   * existing value of the EncryptionMode parameter from SSE_KMS to SSE_S3. But you can’t change the
   * existing value from SSE_S3 to SSE_KMS. To use SSE_S3, create an Identity and Access Management
   * (IAM) role with a policy that allows "arn:aws:s3:::*" to use the following actions:
   * "s3:PutObject", "s3:ListBucket"
   */
  encryptionMode?: EncryptionModeRedshiftSettings;
  /**
   * This setting is only valid for a full-load migration task. Set ExplicitIds to true to have
   * tables with IDENTITY columns override their auto-generated values with explicit values loaded
   * from the source data files used to populate the tables. The default is false.
   */
  explicitIds?: boolean;
  /**
   * The number of threads used to upload a single file. This parameter accepts a value from 1
   * through 64. It defaults to 10. The number of parallel streams used to upload a single .csv file
   * to an S3 bucket using S3 Multipart Upload. For more information, see Multipart upload overview.
   * FileTransferUploadStreams accepts a value from 1 through 64. It defaults to 10.
   */
  fileTransferUploadStreams?: number;
  /**
   * The amount of time to wait (in seconds) before timing out of operations performed by DMS on a
   * Redshift cluster, such as Redshift COPY, INSERT, DELETE, and UPDATE.
   */
  loadTimeout?: number;
  /**
   * The maximum size (in KB) of any .csv file used to load data on an S3 bucket and transfer data
   * to Amazon Redshift. It defaults to 1048576KB (1 GB).
   */
  maxFileSize?: number;
  /** The password for the user named in the username property. */
  password?: string;
  /** The port number for Amazon Redshift. The default value is 5439. */
  port?: number;
  /**
   * A value that specifies to remove surrounding quotation marks from strings in the incoming data.
   * All characters within the quotation marks, including delimiters, are retained. Choose true to
   * remove quotation marks. The default is false.
   */
  removeQuotes?: boolean;
  /** A list of characters that you want to replace. Use with ReplaceChars. */
  replaceInvalidChars?: string;
  /**
   * A value that specifies to replaces the invalid characters specified in ReplaceInvalidChars,
   * substituting the specified characters instead. The default is "?".
   */
  replaceChars?: string;
  /** The name of the Amazon Redshift cluster you are using. */
  serverName?: string;
  /**
   * The Amazon Resource Name (ARN) of the IAM role that has access to the Amazon Redshift service.
   * The role must allow the iam:PassRole action.
   */
  serviceAccessRoleArn?: string;
  /**
   * The KMS key ID. If you are using SSE_KMS for the EncryptionMode, provide this key ID. The key
   * that you use needs an attached policy that enables IAM user permissions and allows use of the
   * key.
   */
  serverSideEncryptionKmsKeyId?: string;
  /**
   * The time format that you want to use. Valid values are auto (case-sensitive),
   * 'timeformat_string', 'epochsecs', or 'epochmillisecs'. It defaults to 10. Using auto recognizes
   * most strings, even some that aren't supported when you use a time format string. If your date
   * and time values use formats different from each other, set this parameter to auto.
   */
  timeFormat?: string;
  /**
   * A value that specifies to remove the trailing white space characters from a VARCHAR string.
   * This parameter applies only to columns with a VARCHAR data type. Choose true to remove unneeded
   * white space. The default is false.
   */
  trimBlanks?: boolean;
  /**
   * A value that specifies to truncate data in columns to the appropriate number of characters, so
   * that the data fits in the column. This parameter applies only to columns with a VARCHAR or CHAR
   * data type, and rows with a size of 4 MB or less. Choose true to truncate data. The default is
   * false.
   */
  truncateColumns?: boolean;
  /** An Amazon Redshift user name for a registered user. */
  username?: string;
  /**
   * The size (in KB) of the in-memory file write buffer used when generating .csv files on the
   * local disk at the DMS replication instance. The default value is 1000 (buffer size is 1000KB).
   */
  writeBufferSize?: number;
  /**
   * The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity
   * and grants the required permissions to access the value in SecretsManagerSecret. The role must
   * allow the iam:PassRole action. SecretsManagerSecret has the value of the Amazon Web Services
   * Secrets Manager secret that allows access to the Amazon Redshift endpoint. You can specify one
   * of two sets of values for these permissions. You can specify the values for this setting and
   * SecretsManagerSecretId. Or you can specify clear-text values for UserName, Password,
   * ServerName, and Port. You can't specify both.
   */
  secretsManagerAccessRoleArn?: string;
  /**
   * The full ARN, partial ARN, or friendly name of the SecretsManagerSecret that contains the
   * Amazon Redshift endpoint connection details.
   */
  secretsManagerSecretId?: string;
  /**
   * When true, lets Redshift migrate the boolean type as boolean. By default, Redshift migrates
   * booleans as varchar(1). You must set this setting on both the source and target endpoints for
   * it to take effect.
   */
  mapBooleanAsBoolean?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redshiftSettingsSchema: Schema<RedshiftSettings> = s.object<RedshiftSettings>(
  {
    acceptAnyDate: s.optional(s.boolean()),
    afterConnectScript: s.optional(s.string()),
    bucketFolder: s.optional(s.string()),
    bucketName: s.optional(s.string()),
    caseSensitiveNames: s.optional(s.boolean()),
    compUpdate: s.optional(s.boolean()),
    connectionTimeout: s.optional(s.int()),
    databaseName: s.optional(s.string()),
    dateFormat: s.optional(s.string()),
    emptyAsNull: s.optional(s.boolean()),
    encryptionMode: s.optional(s.lazy(() => encryptionModeRedshiftSettingsSchema)),
    explicitIds: s.optional(s.boolean()),
    fileTransferUploadStreams: s.optional(s.int()),
    loadTimeout: s.optional(s.int()),
    maxFileSize: s.optional(s.int()),
    password: s.optional(s.string()),
    port: s.optional(s.int()),
    removeQuotes: s.optional(s.boolean()),
    replaceInvalidChars: s.optional(s.string()),
    replaceChars: s.optional(s.string()),
    serverName: s.optional(s.string()),
    serviceAccessRoleArn: s.optional(s.string()),
    serverSideEncryptionKmsKeyId: s.optional(s.string()),
    timeFormat: s.optional(s.string()),
    trimBlanks: s.optional(s.boolean()),
    truncateColumns: s.optional(s.boolean()),
    username: s.optional(s.string()),
    writeBufferSize: s.optional(s.int()),
    secretsManagerAccessRoleArn: s.optional(s.string()),
    secretsManagerSecretId: s.optional(s.string()),
    mapBooleanAsBoolean: s.optional(s.boolean()),
    _keysMap: {
      acceptAnyDate: "AcceptAnyDate",
      afterConnectScript: "AfterConnectScript",
      bucketFolder: "BucketFolder",
      bucketName: "BucketName",
      caseSensitiveNames: "CaseSensitiveNames",
      compUpdate: "CompUpdate",
      connectionTimeout: "ConnectionTimeout",
      databaseName: "DatabaseName",
      dateFormat: "DateFormat",
      emptyAsNull: "EmptyAsNull",
      encryptionMode: "EncryptionMode",
      explicitIds: "ExplicitIds",
      fileTransferUploadStreams: "FileTransferUploadStreams",
      loadTimeout: "LoadTimeout",
      maxFileSize: "MaxFileSize",
      password: "Password",
      port: "Port",
      removeQuotes: "RemoveQuotes",
      replaceInvalidChars: "ReplaceInvalidChars",
      replaceChars: "ReplaceChars",
      serverName: "ServerName",
      serviceAccessRoleArn: "ServiceAccessRoleArn",
      serverSideEncryptionKmsKeyId: "ServerSideEncryptionKmsKeyId",
      timeFormat: "TimeFormat",
      trimBlanks: "TrimBlanks",
      truncateColumns: "TruncateColumns",
      username: "Username",
      writeBufferSize: "WriteBufferSize",
      secretsManagerAccessRoleArn: "SecretsManagerAccessRoleArn",
      secretsManagerSecretId: "SecretsManagerSecretId",
      mapBooleanAsBoolean: "MapBooleanAsBoolean",
    },
  },
  { additionalProperties: s.json() },
);
