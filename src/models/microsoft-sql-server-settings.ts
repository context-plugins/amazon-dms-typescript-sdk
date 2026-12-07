import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  authenticationMethodMicrosoftSqlServerSettingsSchema,
  type AuthenticationMethodMicrosoftSqlServerSettings,
} from "./authentication-method-microsoft-sql-server-settings.js";
import { safeguardPolicySchema, type SafeguardPolicy } from "./safeguard-policy.js";
import { tlogAccessModeSchema, type TlogAccessMode } from "./tlog-access-mode.js";

export type MicrosoftSqlServerSettings = {
  /** Endpoint TCP port. */
  port?: number;
  /** The maximum size of the packets (in bytes) used to transfer data using BCP. */
  bcpPacketSize?: number;
  /** Database name for the endpoint. */
  databaseName?: string;
  /**
   * Specifies a file group for the DMS internal tables. When the replication task starts, all the
   * internal DMS control tables (awsdms_ apply_exception, awsdms_apply, awsdms_changes) are created
   * for the specified file group.
   */
  controlTablesFileGroup?: string;
  /** Endpoint connection password. */
  password?: string;
  /**
   * Cleans and recreates table metadata information on the replication instance when a mismatch
   * occurs. An example is a situation where running an alter DDL statement on a table might result
   * in different information about the table cached in the replication instance.
   */
  querySingleAlwaysOnNode?: boolean;
  /**
   * When this attribute is set to Y, DMS only reads changes from transaction log backups and
   * doesn't read from the active transaction log file during ongoing replication. Setting this
   * parameter to Y enables you to control active transaction log file growth during full load and
   * ongoing replication tasks. However, it can add some source latency to ongoing replication.
   */
  readBackupOnly?: boolean;
  /**
   * Use this attribute to minimize the need to access the backup log and enable DMS to prevent
   * truncation using one of the following two methods. Start transactions in the database: This is
   * the default method. When this method is used, DMS prevents TLOG truncation by mimicking a
   * transaction in the database. As long as such a transaction is open, changes that appear after
   * the transaction started aren't truncated. If you need Microsoft Replication to be enabled in
   * your database, then you must choose this method. Exclusively use sp_repldone within a single
   * task: When this method is used, DMS reads th
   */
  safeguardPolicy?: SafeguardPolicy;
  /**
   * Fully qualified domain name of the endpoint. For an Amazon RDS SQL Server instance, this is the
   * output of DescribeDBInstances, in the Endpoint.Address field.
   */
  serverName?: string;
  /** Endpoint connection user name. */
  username?: string;
  /**
   * Use this to attribute to transfer data for full-load operations using BCP. When the target
   * table contains an identity column that does not exist in the source table, you must disable the
   * use BCP for loading table option.
   */
  useBcpFullLoad?: boolean;
  /**
   * When this attribute is set to Y, DMS processes third-party transaction log backups if they are
   * created in native format.
   */
  useThirdPartyBackupDevice?: boolean;
  /**
   * The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity
   * and grants the required permissions to access the value in SecretsManagerSecret. The role must
   * allow the iam:PassRole action. SecretsManagerSecret has the value of the Amazon Web Services
   * Secrets Manager secret that allows access to the SQL Server endpoint. You can specify one of
   * two sets of values for these permissions. You can specify the values for this setting and
   * SecretsManagerSecretId. Or you can specify clear-text values for UserName, Password,
   * ServerName, and Port. You can't specify both. For m
   */
  secretsManagerAccessRoleArn?: string;
  /**
   * The full ARN, partial ARN, or friendly name of the SecretsManagerSecret that contains the SQL
   * Server endpoint connection details.
   */
  secretsManagerSecretId?: string;
  /**
   * Use the TrimSpaceInChar source endpoint setting to right-trim data on CHAR and NCHAR data types
   * during migration. Setting TrimSpaceInChar does not left-trim data. The default value is true.
   */
  trimSpaceInChar?: boolean;
  /** Indicates the mode used to fetch CDC data. */
  tlogAccessMode?: TlogAccessMode;
  /** Forces LOB lookup on inline LOB. */
  forceLobLookup?: boolean;
  /** Specifies the authentication method to be used with Microsoft SQL Server. */
  authenticationMethod?: AuthenticationMethodMicrosoftSqlServerSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const microsoftSqlServerSettingsSchema: Schema<MicrosoftSqlServerSettings> =
  s.object<MicrosoftSqlServerSettings>(
    {
      port: s.optional(s.int()),
      bcpPacketSize: s.optional(s.int()),
      databaseName: s.optional(s.string()),
      controlTablesFileGroup: s.optional(s.string()),
      password: s.optional(s.string()),
      querySingleAlwaysOnNode: s.optional(s.boolean()),
      readBackupOnly: s.optional(s.boolean()),
      safeguardPolicy: s.optional(s.lazy(() => safeguardPolicySchema)),
      serverName: s.optional(s.string()),
      username: s.optional(s.string()),
      useBcpFullLoad: s.optional(s.boolean()),
      useThirdPartyBackupDevice: s.optional(s.boolean()),
      secretsManagerAccessRoleArn: s.optional(s.string()),
      secretsManagerSecretId: s.optional(s.string()),
      trimSpaceInChar: s.optional(s.boolean()),
      tlogAccessMode: s.optional(s.lazy(() => tlogAccessModeSchema)),
      forceLobLookup: s.optional(s.boolean()),
      authenticationMethod: s.optional(s.lazy(() => authenticationMethodMicrosoftSqlServerSettingsSchema)),
      _keysMap: {
        port: "Port",
        bcpPacketSize: "BcpPacketSize",
        databaseName: "DatabaseName",
        controlTablesFileGroup: "ControlTablesFileGroup",
        password: "Password",
        querySingleAlwaysOnNode: "QuerySingleAlwaysOnNode",
        readBackupOnly: "ReadBackupOnly",
        safeguardPolicy: "SafeguardPolicy",
        serverName: "ServerName",
        username: "Username",
        useBcpFullLoad: "UseBcpFullLoad",
        useThirdPartyBackupDevice: "UseThirdPartyBackupDevice",
        secretsManagerAccessRoleArn: "SecretsManagerAccessRoleArn",
        secretsManagerSecretId: "SecretsManagerSecretId",
        trimSpaceInChar: "TrimSpaceInChar",
        tlogAccessMode: "TlogAccessMode",
        forceLobLookup: "ForceLobLookup",
        authenticationMethod: "AuthenticationMethod",
      },
    },
    { additionalProperties: s.json() },
  );
