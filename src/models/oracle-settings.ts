import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  authenticationMethodOracleSettingsSchema,
  type AuthenticationMethodOracleSettings,
} from "./authentication-method-oracle-settings.js";
import { charLengthSemanticsSchema, type CharLengthSemantics } from "./char-length-semantics.js";

export type OracleSettings = {
  /**
   * Set this attribute to set up table-level supplemental logging for the Oracle database. This
   * attribute enables PRIMARY KEY supplemental logging on all tables selected for a migration task.
   * If you use this option, you still need to enable database-level supplemental logging.
   */
  addSupplementalLogging?: boolean;
  /**
   * Specifies the ID of the destination for the archived redo logs. This value should be the same
   * as a number in the dest_id column of the v$archived_log view. If you work with an additional
   * redo log destination, use the AdditionalArchivedLogDestId option to specify the additional
   * destination ID. Doing this improves performance by ensuring that the correct logs are accessed
   * from the outset.
   */
  archivedLogDestId?: number;
  /**
   * Set this attribute with ArchivedLogDestId in a primary/ standby setup. This attribute is useful
   * in the case of a switchover. In this case, DMS needs to know which destination to get archive
   * redo logs from to read changes. This need arises because the previous primary instance is now a
   * standby instance after switchover. Although DMS supports the use of the Oracle RESETLOGS option
   * to open the database, never use RESETLOGS unless necessary. For additional information about
   * RESETLOGS, see RMAN Data Repair Concepts in the Oracle Database Backup and Recovery User's
   * Guide.
   */
  additionalArchivedLogDestId?: number;
  /**
   * Specifies the IDs of one more destinations for one or more archived redo logs. These IDs are
   * the values of the dest_id column in the v$archived_log view. Use this setting with the
   * archivedLogDestId extra connection attribute in a primary-to-single setup or a
   * primary-to-multiple-standby setup. This setting is useful in a switchover when you use an
   * Oracle Data Guard database as a source. In this case, DMS needs information about what
   * destination to get archive redo logs from to read changes. DMS needs this because after the
   * switchover the previous primary is a standby instance. For example, in a
   */
  extraArchivedLogDestIds?: number[];
  /**
   * Set this attribute to true to enable replication of Oracle tables containing columns that are
   * nested tables or defined types.
   */
  allowSelectNestedTables?: boolean;
  /**
   * Set this attribute to change the number of threads that DMS configures to perform a change data
   * capture (CDC) load using Oracle Automatic Storage Management (ASM). You can specify an integer
   * value between 2 (the default) and 8 (the maximum). Use this attribute together with the
   * readAheadBlocks attribute.
   */
  parallelAsmReadThreads?: number;
  /**
   * Set this attribute to change the number of read-ahead blocks that DMS configures to perform a
   * change data capture (CDC) load using Oracle Automatic Storage Management (ASM). You can specify
   * an integer value between 1000 (the default) and 200,000 (the maximum).
   */
  readAheadBlocks?: number;
  /**
   * Set this attribute to false in order to use the Binary Reader to capture change data for an
   * Amazon RDS for Oracle as the source. This tells the DMS instance to not access redo logs
   * through any specified path prefix replacement using direct file access.
   */
  accessAlternateDirectly?: boolean;
  /**
   * Set this attribute to true in order to use the Binary Reader to capture change data for an
   * Amazon RDS for Oracle as the source. This tells the DMS instance to use any specified prefix
   * replacement to access all online redo logs.
   */
  useAlternateFolderForOnline?: boolean;
  /**
   * Set this string attribute to the required value in order to use the Binary Reader to capture
   * change data for an Amazon RDS for Oracle as the source. This value specifies the default Oracle
   * root used to access the redo logs.
   */
  oraclePathPrefix?: string;
  /**
   * Set this string attribute to the required value in order to use the Binary Reader to capture
   * change data for an Amazon RDS for Oracle as the source. This value specifies the path prefix
   * used to replace the default Oracle root to access the redo logs.
   */
  usePathPrefix?: string;
  /**
   * Set this attribute to true in order to use the Binary Reader to capture change data for an
   * Amazon RDS for Oracle as the source. This setting tells DMS instance to replace the default
   * Oracle root with the specified usePathPrefix setting to access the redo logs.
   */
  replacePathPrefix?: boolean;
  /**
   * Set this attribute to enable homogenous tablespace replication and create existing tables or
   * indexes under the same tablespace on the target.
   */
  enableHomogenousTablespace?: boolean;
  /**
   * When set to true, this attribute helps to increase the commit rate on the Oracle target
   * database by writing directly to tables and not writing a trail to database logs.
   */
  directPathNoLog?: boolean;
  /**
   * When this field is set to True, DMS only accesses the archived redo logs. If the archived redo
   * logs are stored on Automatic Storage Management (ASM) only, the DMS user account needs to be
   * granted ASM privileges.
   */
  archivedLogsOnly?: boolean;
  /**
   * For an Oracle source endpoint, your Oracle Automatic Storage Management (ASM) password. You can
   * set this value from the asm_user_password value. You set this value as part of the
   * comma-separated value that you set to the Password request parameter when you create the
   * endpoint to access transaction logs using Binary Reader. For more information, see
   * Configuration for change data capture (CDC) on an Oracle source database.
   */
  asmPassword?: string;
  /**
   * For an Oracle source endpoint, your ASM server address. You can set this value from the
   * asm_server value. You set asm_server as part of the extra connection attribute string to access
   * an Oracle server with Binary Reader that uses ASM. For more information, see Configuration for
   * change data capture (CDC) on an Oracle source database.
   */
  asmServer?: string;
  /**
   * For an Oracle source endpoint, your ASM user name. You can set this value from the asm_user
   * value. You set asm_user as part of the extra connection attribute string to access an Oracle
   * server with Binary Reader that uses ASM. For more information, see Configuration for change
   * data capture (CDC) on an Oracle source database.
   */
  asmUser?: string;
  /**
   * Specifies whether the length of a character column is in bytes or in characters. To indicate
   * that the character column length is in characters, set this attribute to CHAR. Otherwise, the
   * character column length is in bytes. Example: charLengthSemantics=CHAR;
   */
  charLengthSemantics?: CharLengthSemantics;
  /** Database name for the endpoint. */
  databaseName?: string;
  /**
   * When set to true, this attribute specifies a parallel load when useDirectPathFullLoad is set to
   * Y. This attribute also only applies when you use the DMS parallel load feature. Note that the
   * target table cannot have any constraints or indexes.
   */
  directPathParallelLoad?: boolean;
  /**
   * When set to true, this attribute causes a task to fail if the actual size of an LOB column is
   * greater than the specified LobMaxSize. If a task is set to limited LOB mode and this option is
   * set to true, the task fails instead of truncating the LOB data.
   */
  failTasksOnLobTruncation?: boolean;
  /**
   * Specifies the number scale. You can select a scale up to 38, or you can select FLOAT. By
   * default, the NUMBER data type is converted to precision 38, scale 10. Example:
   * numberDataTypeScale=12
   */
  numberDatatypeScale?: number;
  /** Endpoint connection password. */
  password?: string;
  /** Endpoint TCP port. */
  port?: number;
  /** When set to true, this attribute supports tablespace replication. */
  readTableSpaceName?: boolean;
  /**
   * Specifies the number of seconds that the system waits before resending a query. Example:
   * retryInterval=6;
   */
  retryInterval?: number;
  /**
   * For an Oracle source endpoint, the transparent data encryption (TDE) password required by DMS
   * to access Oracle redo logs encrypted by TDE using Binary Reader. It is also the TDE_Password
   * part of the comma-separated value you set to the Password request parameter when you create the
   * endpoint. The SecurityDbEncryption setting is related to this SecurityDbEncryptionName setting.
   * For more information, see Supported encryption methods for using Oracle as a source for DMS in
   * the Database Migration Service User Guide.
   */
  securityDbEncryption?: string;
  /**
   * For an Oracle source endpoint, the name of a key used for the transparent data encryption (TDE)
   * of the columns and tablespaces in an Oracle source database that is encrypted using TDE. The
   * key value is the value of the SecurityDbEncryption setting. For more information on setting the
   * key name value of SecurityDbEncryptionName, see the information and example for setting the
   * securityDbEncryptionName extra connection attribute in Supported encryption methods for using
   * Oracle as a source for DMS in the Database Migration Service User Guide.
   */
  securityDbEncryptionName?: string;
  /**
   * Fully qualified domain name of the endpoint. For an Amazon RDS Oracle instance, this is the
   * output of DescribeDBInstances, in the Endpoint.Address field.
   */
  serverName?: string;
  /**
   * Use this attribute to convert SDO_GEOMETRY to GEOJSON format. By default, DMS calls the
   * SDO2GEOJSON custom function if present and accessible. Or you can create your own custom
   * function that mimics the operation of SDOGEOJSON and set SpatialDataOptionToGeoJsonFunctionName
   * to call it instead.
   */
  spatialDataOptionToGeoJsonFunctionName?: string;
  /**
   * Use this attribute to specify a time in minutes for the delay in standby sync. If the source is
   * an Oracle Active Data Guard standby database, use this attribute to specify the time lag
   * between primary and standby databases. In DMS, you can create an Oracle CDC task that uses an
   * Active Data Guard standby instance as a source for replicating ongoing changes. Doing this
   * eliminates the need to connect to an active database that might be in production.
   */
  standbyDelayTime?: number;
  /** Endpoint connection user name. */
  username?: string;
  /**
   * Set this attribute to True to capture change data using the Binary Reader utility. Set
   * UseLogminerReader to False to set this attribute to True. To use Binary Reader with Amazon RDS
   * for Oracle as the source, you set additional attributes. For more information about using this
   * setting with Oracle Automatic Storage Management (ASM), see Using Oracle LogMiner or DMS Binary
   * Reader for CDC.
   */
  useBFile?: boolean;
  /**
   * Set this attribute to True to have DMS use a direct path full load. Specify this value to use
   * the direct path protocol in the Oracle Call Interface (OCI). By using this OCI protocol, you
   * can bulk-load Oracle target tables during a full load.
   */
  useDirectPathFullLoad?: boolean;
  /**
   * Set this attribute to True to capture change data using the Oracle LogMiner utility (the
   * default). Set this attribute to False if you want to access the redo logs as a binary file.
   * When you set UseLogminerReader to False, also set UseBfile to True. For more information on
   * this setting and using Oracle ASM, see Using Oracle LogMiner or DMS Binary Reader for CDC in
   * the DMS User Guide.
   */
  useLogminerReader?: boolean;
  /**
   * The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity
   * and grants the required permissions to access the value in SecretsManagerSecret. The role must
   * allow the iam:PassRole action. SecretsManagerSecret has the value of the Amazon Web Services
   * Secrets Manager secret that allows access to the Oracle endpoint. You can specify one of two
   * sets of values for these permissions. You can specify the values for this setting and
   * SecretsManagerSecretId. Or you can specify clear-text values for UserName, Password,
   * ServerName, and Port. You can't specify both. For more
   */
  secretsManagerAccessRoleArn?: string;
  /**
   * The full ARN, partial ARN, or friendly name of the SecretsManagerSecret that contains the
   * Oracle endpoint connection details.
   */
  secretsManagerSecretId?: string;
  /**
   * Required only if your Oracle endpoint uses Automatic Storage Management (ASM). The full ARN of
   * the IAM role that specifies DMS as the trusted entity and grants the required permissions to
   * access the SecretsManagerOracleAsmSecret. This SecretsManagerOracleAsmSecret has the secret
   * value that allows access to the Oracle ASM of the endpoint. You can specify one of two sets of
   * values for these permissions. You can specify the values for this setting and
   * SecretsManagerOracleAsmSecretId. Or you can specify clear-text values for AsmUser, AsmPassword,
   * and AsmServerName. You can't specify both. For more
   */
  secretsManagerOracleAsmAccessRoleArn?: string;
  /**
   * Required only if your Oracle endpoint uses Automatic Storage Management (ASM). The full ARN,
   * partial ARN, or friendly name of the SecretsManagerOracleAsmSecret that contains the Oracle ASM
   * connection details for the Oracle endpoint.
   */
  secretsManagerOracleAsmSecretId?: string;
  /**
   * Use the TrimSpaceInChar source endpoint setting to trim data on CHAR and NCHAR data types
   * during migration. The default value is true.
   */
  trimSpaceInChar?: boolean;
  /** When true, converts timestamps with the timezone datatype to their UTC value. */
  convertTimestampWithZoneToUtc?: boolean;
  /**
   * The timeframe in minutes to check for open transactions for a CDC-only task. You can specify an
   * integer value between 0 (the default) and 240 (the maximum). This parameter is only valid in
   * DMS version 3.5.0 and later.
   */
  openTransactionWindow?: number;
  /** Specifies the authentication method to be used with Oracle. */
  authenticationMethod?: AuthenticationMethodOracleSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const oracleSettingsSchema: Schema<OracleSettings> = s.object<OracleSettings>(
  {
    addSupplementalLogging: s.optional(s.boolean()),
    archivedLogDestId: s.optional(s.int()),
    additionalArchivedLogDestId: s.optional(s.int()),
    extraArchivedLogDestIds: s.optional(s.array(s.int())),
    allowSelectNestedTables: s.optional(s.boolean()),
    parallelAsmReadThreads: s.optional(s.int()),
    readAheadBlocks: s.optional(s.int()),
    accessAlternateDirectly: s.optional(s.boolean()),
    useAlternateFolderForOnline: s.optional(s.boolean()),
    oraclePathPrefix: s.optional(s.string()),
    usePathPrefix: s.optional(s.string()),
    replacePathPrefix: s.optional(s.boolean()),
    enableHomogenousTablespace: s.optional(s.boolean()),
    directPathNoLog: s.optional(s.boolean()),
    archivedLogsOnly: s.optional(s.boolean()),
    asmPassword: s.optional(s.string()),
    asmServer: s.optional(s.string()),
    asmUser: s.optional(s.string()),
    charLengthSemantics: s.optional(s.lazy(() => charLengthSemanticsSchema)),
    databaseName: s.optional(s.string()),
    directPathParallelLoad: s.optional(s.boolean()),
    failTasksOnLobTruncation: s.optional(s.boolean()),
    numberDatatypeScale: s.optional(s.int()),
    password: s.optional(s.string()),
    port: s.optional(s.int()),
    readTableSpaceName: s.optional(s.boolean()),
    retryInterval: s.optional(s.int()),
    securityDbEncryption: s.optional(s.string()),
    securityDbEncryptionName: s.optional(s.string()),
    serverName: s.optional(s.string()),
    spatialDataOptionToGeoJsonFunctionName: s.optional(s.string()),
    standbyDelayTime: s.optional(s.int()),
    username: s.optional(s.string()),
    useBFile: s.optional(s.boolean()),
    useDirectPathFullLoad: s.optional(s.boolean()),
    useLogminerReader: s.optional(s.boolean()),
    secretsManagerAccessRoleArn: s.optional(s.string()),
    secretsManagerSecretId: s.optional(s.string()),
    secretsManagerOracleAsmAccessRoleArn: s.optional(s.string()),
    secretsManagerOracleAsmSecretId: s.optional(s.string()),
    trimSpaceInChar: s.optional(s.boolean()),
    convertTimestampWithZoneToUtc: s.optional(s.boolean()),
    openTransactionWindow: s.optional(s.int()),
    authenticationMethod: s.optional(s.lazy(() => authenticationMethodOracleSettingsSchema)),
    _keysMap: {
      addSupplementalLogging: "AddSupplementalLogging",
      archivedLogDestId: "ArchivedLogDestId",
      additionalArchivedLogDestId: "AdditionalArchivedLogDestId",
      extraArchivedLogDestIds: "ExtraArchivedLogDestIds",
      allowSelectNestedTables: "AllowSelectNestedTables",
      parallelAsmReadThreads: "ParallelAsmReadThreads",
      readAheadBlocks: "ReadAheadBlocks",
      accessAlternateDirectly: "AccessAlternateDirectly",
      useAlternateFolderForOnline: "UseAlternateFolderForOnline",
      oraclePathPrefix: "OraclePathPrefix",
      usePathPrefix: "UsePathPrefix",
      replacePathPrefix: "ReplacePathPrefix",
      enableHomogenousTablespace: "EnableHomogenousTablespace",
      directPathNoLog: "DirectPathNoLog",
      archivedLogsOnly: "ArchivedLogsOnly",
      asmPassword: "AsmPassword",
      asmServer: "AsmServer",
      asmUser: "AsmUser",
      charLengthSemantics: "CharLengthSemantics",
      databaseName: "DatabaseName",
      directPathParallelLoad: "DirectPathParallelLoad",
      failTasksOnLobTruncation: "FailTasksOnLobTruncation",
      numberDatatypeScale: "NumberDatatypeScale",
      password: "Password",
      port: "Port",
      readTableSpaceName: "ReadTableSpaceName",
      retryInterval: "RetryInterval",
      securityDbEncryption: "SecurityDbEncryption",
      securityDbEncryptionName: "SecurityDbEncryptionName",
      serverName: "ServerName",
      spatialDataOptionToGeoJsonFunctionName: "SpatialDataOptionToGeoJsonFunctionName",
      standbyDelayTime: "StandbyDelayTime",
      username: "Username",
      useBFile: "UseBFile",
      useDirectPathFullLoad: "UseDirectPathFullLoad",
      useLogminerReader: "UseLogminerReader",
      secretsManagerAccessRoleArn: "SecretsManagerAccessRoleArn",
      secretsManagerSecretId: "SecretsManagerSecretId",
      secretsManagerOracleAsmAccessRoleArn: "SecretsManagerOracleAsmAccessRoleArn",
      secretsManagerOracleAsmSecretId: "SecretsManagerOracleAsmSecretId",
      trimSpaceInChar: "TrimSpaceInChar",
      convertTimestampWithZoneToUtc: "ConvertTimestampWithZoneToUTC",
      openTransactionWindow: "OpenTransactionWindow",
      authenticationMethod: "AuthenticationMethod",
    },
  },
  { additionalProperties: s.json() },
);
