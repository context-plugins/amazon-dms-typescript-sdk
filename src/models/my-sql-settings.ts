import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authenticationMethodSchema, type AuthenticationMethod } from "./authentication-method.js";
import { targetDbTypeSchema, type TargetDbType } from "./target-db-type.js";

export type MySqlSettings = {
  /**
   * Specifies a script to run immediately after DMS connects to the endpoint. The migration task
   * continues running regardless if the SQL statement succeeds or fails. For this parameter,
   * provide the code of the script itself, not the name of a file containing the script.
   */
  afterConnectScript?: string;
  /**
   * Cleans and recreates table metadata information on the replication instance when a mismatch
   * occurs. For example, in a situation where running an alter DDL on the table could result in
   * different information about the table cached in the replication instance.
   */
  cleanSourceMetadataOnMismatch?: boolean;
  /**
   * Database name for the endpoint. For a MySQL source or target endpoint, don't explicitly specify
   * the database using the DatabaseName request parameter on either the CreateEndpoint or
   * ModifyEndpoint API call. Specifying DatabaseName when you create or modify a MySQL endpoint
   * replicates all the task tables to this single database. For MySQL endpoints, you specify the
   * database only when you specify the schema in the table-mapping rules of the DMS task.
   */
  databaseName?: string;
  /**
   * Specifies how often to check the binary log for new changes/events when the database is idle.
   * The default is five seconds. Example: eventsPollInterval=5; In the example, DMS checks for
   * changes in the binary logs every five seconds.
   */
  eventsPollInterval?: number;
  /**
   * Specifies where to migrate source tables on the target, either to a single database or multiple
   * databases. If you specify SPECIFIC_DATABASE, specify the database name using the DatabaseName
   * parameter of the Endpoint object. Example: targetDbType=MULTIPLE_DATABASES
   */
  targetDbType?: TargetDbType;
  /**
   * Specifies the maximum size (in KB) of any .csv file used to transfer data to a MySQL-compatible
   * database. Example: maxFileSize=512
   */
  maxFileSize?: number;
  /**
   * Improves performance when loading data into the MySQL-compatible target database. Specifies how
   * many threads to use to load the data into the MySQL-compatible target database. Setting a large
   * number of threads can have an adverse effect on database performance, because a separate
   * connection is required for each thread. The default is one. Example: parallelLoadThreads=1
   */
  parallelLoadThreads?: number;
  /** Endpoint connection password. */
  password?: string;
  /** Endpoint TCP port. */
  port?: number;
  /**
   * The host name of the endpoint database. For an Amazon RDS MySQL instance, this is the output of
   * DescribeDBInstances, in the Endpoint.Address field. For an Aurora MySQL instance, this is the
   * output of DescribeDBClusters, in the Endpoint field.
   */
  serverName?: string;
  /**
   * Specifies the time zone for the source MySQL database. Example: serverTimezone=US/Pacific;
   * Note: Do not enclose time zones in single quotes.
   */
  serverTimezone?: string;
  /** Endpoint connection user name. */
  username?: string;
  /**
   * The full Amazon Resource Name (ARN) of the IAM role that specifies DMS as the trusted entity
   * and grants the required permissions to access the value in SecretsManagerSecret. The role must
   * allow the iam:PassRole action. SecretsManagerSecret has the value of the Amazon Web Services
   * Secrets Manager secret that allows access to the MySQL endpoint. You can specify one of two
   * sets of values for these permissions. You can specify the values for this setting and
   * SecretsManagerSecretId. Or you can specify clear-text values for UserName, Password,
   * ServerName, and Port. You can't specify both. For more i
   */
  secretsManagerAccessRoleArn?: string;
  /**
   * The full ARN, partial ARN, or friendly name of the SecretsManagerSecret that contains the MySQL
   * endpoint connection details.
   */
  secretsManagerSecretId?: string;
  /** Sets the client statement timeout (in seconds) for a MySQL source endpoint. */
  executeTimeout?: number;
  /**
   * The IAM role you can use to authenticate when connecting to your endpoint. Ensure to include
   * iam:PassRole and rds-db:connect actions in permission policy.
   */
  serviceAccessRoleArn?: string;
  /** This attribute allows you to specify the authentication method as "iam auth". */
  authenticationMethod?: AuthenticationMethod;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const mySqlSettingsSchema: Schema<MySqlSettings> = s.object<MySqlSettings>(
  {
    afterConnectScript: s.optional(s.string()),
    cleanSourceMetadataOnMismatch: s.optional(s.boolean()),
    databaseName: s.optional(s.string()),
    eventsPollInterval: s.optional(s.int()),
    targetDbType: s.optional(s.lazy(() => targetDbTypeSchema)),
    maxFileSize: s.optional(s.int()),
    parallelLoadThreads: s.optional(s.int()),
    password: s.optional(s.string()),
    port: s.optional(s.int()),
    serverName: s.optional(s.string()),
    serverTimezone: s.optional(s.string()),
    username: s.optional(s.string()),
    secretsManagerAccessRoleArn: s.optional(s.string()),
    secretsManagerSecretId: s.optional(s.string()),
    executeTimeout: s.optional(s.int()),
    serviceAccessRoleArn: s.optional(s.string()),
    authenticationMethod: s.optional(s.lazy(() => authenticationMethodSchema)),
    _keysMap: {
      afterConnectScript: "AfterConnectScript",
      cleanSourceMetadataOnMismatch: "CleanSourceMetadataOnMismatch",
      databaseName: "DatabaseName",
      eventsPollInterval: "EventsPollInterval",
      targetDbType: "TargetDbType",
      maxFileSize: "MaxFileSize",
      parallelLoadThreads: "ParallelLoadThreads",
      password: "Password",
      port: "Port",
      serverName: "ServerName",
      serverTimezone: "ServerTimezone",
      username: "Username",
      secretsManagerAccessRoleArn: "SecretsManagerAccessRoleArn",
      secretsManagerSecretId: "SecretsManagerSecretId",
      executeTimeout: "ExecuteTimeout",
      serviceAccessRoleArn: "ServiceAccessRoleArn",
      authenticationMethod: "AuthenticationMethod",
    },
  },
  { additionalProperties: s.json() },
);
