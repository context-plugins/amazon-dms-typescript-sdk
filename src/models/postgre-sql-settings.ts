import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authenticationMethodSchema, type AuthenticationMethod } from "./authentication-method.js";
import { databaseModeSchema, type DatabaseMode } from "./database-mode.js";
import { mapLongVarcharAsSchema, type MapLongVarcharAs } from "./map-long-varchar-as.js";
import { pluginNameSchema, type PluginName } from "./plugin-name.js";

export type PostgreSqlSettings = {
  /**
   * For use with change data capture (CDC) only, this attribute has DMS bypass foreign keys and
   * user triggers to reduce the time it takes to bulk load data. Example: afterConnectScript=SET
   * session_replication_role='replica'
   */
  afterConnectScript?: string;
  /**
   * To capture DDL events, DMS creates various artifacts in the PostgreSQL database when the task
   * starts. You can later remove these artifacts. The default value is true. If this value is set
   * to N, you don't have to create tables or triggers on the source database.
   */
  captureDdls?: boolean;
  /**
   * Specifies the maximum size (in KB) of any .csv file used to transfer data to PostgreSQL. The
   * default value is 32,768 KB (32 MB). Example: maxFileSize=512
   */
  maxFileSize?: number;
  /** Database name for the endpoint. */
  databaseName?: string;
  /**
   * The schema in which the operational DDL database artifacts are created. The default value is
   * public. Example: ddlArtifactsSchema=xyzddlschema;
   */
  ddlArtifactsSchema?: string;
  /**
   * Sets the client statement timeout for the PostgreSQL instance, in seconds. The default value is
   * 60 seconds. Example: executeTimeout=100;
   */
  executeTimeout?: number;
  /**
   * When set to true, this value causes a task to fail if the actual size of a LOB column is
   * greater than the specified LobMaxSize. The default value is false. If task is set to Limited
   * LOB mode and this option is set to true, the task fails instead of truncating the LOB data.
   */
  failTasksOnLobTruncation?: boolean;
  /**
   * The write-ahead log (WAL) heartbeat feature mimics a dummy transaction. By doing this, it
   * prevents idle logical replication slots from holding onto old WAL logs, which can result in
   * storage full situations on the source. This heartbeat keeps restart_lsn moving and prevents
   * storage full scenarios. The default value is false.
   */
  heartbeatEnable?: boolean;
  /** Sets the schema in which the heartbeat artifacts are created. The default value is public. */
  heartbeatSchema?: string;
  /** Sets the WAL heartbeat frequency (in minutes). The default value is 5 minutes. */
  heartbeatFrequency?: number;
  /** Endpoint connection password. */
  password?: string;
  /** Endpoint TCP port. The default is 5432. */
  port?: number;
  /**
   * The host name of the endpoint database. For an Amazon RDS PostgreSQL instance, this is the
   * output of DescribeDBInstances, in the Endpoint.Address field. For an Aurora PostgreSQL
   * instance, this is the output of DescribeDBClusters, in the Endpoint field.
   */
  serverName?: string;
  /** Endpoint connection user name. */
  username?: string;
  /**
   * Sets the name of a previously created logical replication slot for a change data capture (CDC)
   * load of the PostgreSQL source instance. When used with the CdcStartPosition request parameter
   * for the DMS API , this attribute also makes it possible to use native CDC start points. DMS
   * verifies that the specified logical replication slot exists before starting the CDC load task.
   * It also verifies that the task was created with a valid setting of CdcStartPosition. If the
   * specified slot doesn't exist or the task doesn't have a valid CdcStartPosition setting, DMS
   * raises an error. For more information ab
   */
  slotName?: string;
  /** Specifies the plugin to use to create a replication slot. The default value is pglogical. */
  pluginName?: PluginName;
  /**
   * The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity
   * and grants the required permissions to access the value in SecretsManagerSecret. The role must
   * allow the iam:PassRole action. SecretsManagerSecret has the value of the Amazon Web Services
   * Secrets Manager secret that allows access to the PostgreSQL endpoint. You can specify one of
   * two sets of values for these permissions. You can specify the values for this setting and
   * SecretsManagerSecretId. Or you can specify clear-text values for UserName, Password,
   * ServerName, and Port. You can't specify both. For m
   */
  secretsManagerAccessRoleArn?: string;
  /**
   * The full ARN, partial ARN, or friendly name of the SecretsManagerSecret that contains the
   * PostgreSQL endpoint connection details.
   */
  secretsManagerSecretId?: string;
  /**
   * Use the TrimSpaceInChar source endpoint setting to trim data on CHAR and NCHAR data types
   * during migration. The default value is true.
   */
  trimSpaceInChar?: boolean;
  /**
   * When true, lets PostgreSQL migrate the boolean type as boolean. By default, PostgreSQL migrates
   * booleans as varchar(5). You must set this setting on both the source and target endpoints for
   * it to take effect. The default value is false.
   */
  mapBooleanAsBoolean?: boolean;
  /** When true, DMS migrates JSONB values as CLOB. The default value is false. */
  mapJsonbAsClob?: boolean;
  /** Sets what datatype to map LONG values as. The default value is wstring. */
  mapLongVarcharAs?: MapLongVarcharAs;
  /**
   * Specifies the default behavior of the replication's handling of PostgreSQL- compatible
   * endpoints that require some additional configuration, such as Babelfish endpoints.
   */
  databaseMode?: DatabaseMode;
  /** The Babelfish for Aurora PostgreSQL database name for the endpoint. */
  babelfishDatabaseName?: string;
  /**
   * Disables the Unicode source filter with PostgreSQL, for values passed into the Selection rule
   * filter on Source Endpoint column values. By default DMS performs source filter comparisons
   * using a Unicode string which can cause look ups to ignore the indexes in the text columns and
   * slow down migrations. Unicode support should only be disabled when using a selection rule
   * filter is on a text column in the Source database that is indexed.
   */
  disableUnicodeSourceFilter?: boolean;
  /**
   * The IAM role arn you can use to authenticate the connection to your endpoint. Ensure to include
   * iam:PassRole and rds-db:connect actions in permission policy.
   */
  serviceAccessRoleArn?: string;
  /** This attribute allows you to specify the authentication method as "iam auth". */
  authenticationMethod?: AuthenticationMethod;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const postgreSqlSettingsSchema: Schema<PostgreSqlSettings> = s.object<PostgreSqlSettings>(
  {
    afterConnectScript: s.optional(s.string()),
    captureDdls: s.optional(s.boolean()),
    maxFileSize: s.optional(s.int()),
    databaseName: s.optional(s.string()),
    ddlArtifactsSchema: s.optional(s.string()),
    executeTimeout: s.optional(s.int()),
    failTasksOnLobTruncation: s.optional(s.boolean()),
    heartbeatEnable: s.optional(s.boolean()),
    heartbeatSchema: s.optional(s.string()),
    heartbeatFrequency: s.optional(s.int()),
    password: s.optional(s.string()),
    port: s.optional(s.int()),
    serverName: s.optional(s.string()),
    username: s.optional(s.string()),
    slotName: s.optional(s.string()),
    pluginName: s.optional(s.lazy(() => pluginNameSchema)),
    secretsManagerAccessRoleArn: s.optional(s.string()),
    secretsManagerSecretId: s.optional(s.string()),
    trimSpaceInChar: s.optional(s.boolean()),
    mapBooleanAsBoolean: s.optional(s.boolean()),
    mapJsonbAsClob: s.optional(s.boolean()),
    mapLongVarcharAs: s.optional(s.lazy(() => mapLongVarcharAsSchema)),
    databaseMode: s.optional(s.lazy(() => databaseModeSchema)),
    babelfishDatabaseName: s.optional(s.string()),
    disableUnicodeSourceFilter: s.optional(s.boolean()),
    serviceAccessRoleArn: s.optional(s.string()),
    authenticationMethod: s.optional(s.lazy(() => authenticationMethodSchema)),
    _keysMap: {
      afterConnectScript: "AfterConnectScript",
      captureDdls: "CaptureDdls",
      maxFileSize: "MaxFileSize",
      databaseName: "DatabaseName",
      ddlArtifactsSchema: "DdlArtifactsSchema",
      executeTimeout: "ExecuteTimeout",
      failTasksOnLobTruncation: "FailTasksOnLobTruncation",
      heartbeatEnable: "HeartbeatEnable",
      heartbeatSchema: "HeartbeatSchema",
      heartbeatFrequency: "HeartbeatFrequency",
      password: "Password",
      port: "Port",
      serverName: "ServerName",
      username: "Username",
      slotName: "SlotName",
      pluginName: "PluginName",
      secretsManagerAccessRoleArn: "SecretsManagerAccessRoleArn",
      secretsManagerSecretId: "SecretsManagerSecretId",
      trimSpaceInChar: "TrimSpaceInChar",
      mapBooleanAsBoolean: "MapBooleanAsBoolean",
      mapJsonbAsClob: "MapJsonbAsClob",
      mapLongVarcharAs: "MapLongVarcharAs",
      databaseMode: "DatabaseMode",
      babelfishDatabaseName: "BabelfishDatabaseName",
      disableUnicodeSourceFilter: "DisableUnicodeSourceFilter",
      serviceAccessRoleArn: "ServiceAccessRoleArn",
      authenticationMethod: "AuthenticationMethod",
    },
  },
  { additionalProperties: s.json() },
);
