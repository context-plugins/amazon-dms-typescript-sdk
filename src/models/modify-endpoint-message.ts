import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dmsTransferSettingsSchema, type DmsTransferSettings } from "./dms-transfer-settings.js";
import { docDbSettingsSchema, type DocDbSettings } from "./doc-db-settings.js";
import { dynamoDbSettingsSchema, type DynamoDbSettings } from "./dynamo-db-settings.js";
import { elasticsearchSettingsSchema, type ElasticsearchSettings } from "./elasticsearch-settings.js";
import { endpointTypeSchema, type EndpointType } from "./endpoint-type.js";
import { gcpMySqlSettingsSchema, type GcpMySqlSettings } from "./gcp-my-sql-settings.js";
import { ibmDb2SettingsSchema, type IbmDb2Settings } from "./ibm-db2-settings.js";
import { kafkaSettingsSchema, type KafkaSettings } from "./kafka-settings.js";
import { kinesisSettingsSchema, type KinesisSettings } from "./kinesis-settings.js";
import {
  microsoftSqlServerSettingsSchema,
  type MicrosoftSqlServerSettings,
} from "./microsoft-sql-server-settings.js";
import { mongoDbSettingsSchema, type MongoDbSettings } from "./mongo-db-settings.js";
import { mySqlSettingsSchema, type MySqlSettings } from "./my-sql-settings.js";
import { neptuneSettingsSchema, type NeptuneSettings } from "./neptune-settings.js";
import { oracleSettingsSchema, type OracleSettings } from "./oracle-settings.js";
import { postgreSqlSettingsSchema, type PostgreSqlSettings } from "./postgre-sql-settings.js";
import { redisSettingsSchema, type RedisSettings } from "./redis-settings.js";
import { redshiftSettingsSchema, type RedshiftSettings } from "./redshift-settings.js";
import { s3SettingsSchema, type S3Settings } from "./s3-settings.js";
import { sslModeVariantJbqikvSchema, type SslModeVariantJbqikv } from "./ssl-mode-variant-jbqikv.js";
import { sybaseSettingsSchema, type SybaseSettings } from "./sybase-settings.js";
import { timestreamSettingsSchema, type TimestreamSettings } from "./timestream-settings.js";

export type ModifyEndpointMessage = {
  /** The Amazon Resource Name (ARN) string that uniquely identifies the endpoint. */
  endpointArn: string;
  /**
   * The database endpoint identifier. Identifiers must begin with a letter and must contain only
   * ASCII letters, digits, and hyphens. They can't end with a hyphen or contain two consecutive
   * hyphens.
   */
  endpointIdentifier?: string;
  /** The type of endpoint. Valid values are source and target. */
  endpointType?: EndpointType;
  /**
   * The database engine name. Valid values, depending on the EndpointType, include "mysql",
   * "oracle", "postgres", "mariadb", "aurora", "aurora-postgresql", "redshift", "s3", "db2",
   * "db2-zos", "azuredb", "sybase", "dynamodb", "mongodb", "kinesis", "kafka", "elasticsearch",
   * "documentdb", "sqlserver", "neptune", and "babelfish".
   */
  engineName?: string;
  /** The user name to be used to login to the endpoint database. */
  username?: string;
  /** The password to be used to login to the endpoint database. */
  password?: string;
  /** The name of the server where the endpoint database resides. */
  serverName?: string;
  /** The port used by the endpoint database. */
  port?: number;
  /**
   * The name of the endpoint database. For a MySQL source or target endpoint, do not specify
   * DatabaseName.
   */
  databaseName?: string;
  /**
   * Additional attributes associated with the connection. To reset this parameter, pass the empty
   * string ("") as an argument.
   */
  extraConnectionAttributes?: string;
  /** The Amazon Resource Name (ARN) of the certificate used for SSL connection. */
  certificateArn?: string;
  /** The SSL mode used to connect to the endpoint. The default value is none. */
  sslMode?: SslModeVariantJbqikv;
  /**
   * The Amazon Resource Name (ARN) for the IAM role you want to use to modify the endpoint. The
   * role must allow the iam:PassRole action.
   */
  serviceAccessRoleArn?: string;
  /** The external table definition. */
  externalTableDefinition?: string;
  dynamoDbSettings?: DynamoDbSettings;
  s3Settings?: S3Settings;
  dmsTransferSettings?: DmsTransferSettings;
  mongoDbSettings?: MongoDbSettings;
  kinesisSettings?: KinesisSettings;
  kafkaSettings?: KafkaSettings;
  elasticsearchSettings?: ElasticsearchSettings;
  neptuneSettings?: NeptuneSettings;
  redshiftSettings?: RedshiftSettings;
  postgreSqlSettings?: PostgreSqlSettings;
  mySqlSettings?: MySqlSettings;
  oracleSettings?: OracleSettings;
  sybaseSettings?: SybaseSettings;
  microsoftSqlServerSettings?: MicrosoftSqlServerSettings;
  ibmDb2Settings?: IbmDb2Settings;
  docDbSettings?: DocDbSettings;
  redisSettings?: RedisSettings;
  /**
   * If this attribute is Y, the current call to ModifyEndpoint replaces all existing endpoint
   * settings with the exact settings that you specify in this call. If this attribute is N, the
   * current call to ModifyEndpoint does two things: It replaces any endpoint settings that already
   * exist with new values, for settings with the same names. It creates new endpoint settings that
   * you specify in the call, for settings with different names. For example, if you call
   * create-endpoint ... --endpoint-settings '{"a":1}' ..., the endpoint has the following endpoint
   * settings: '{"a":1}'. If you then call modify-end
   */
  exactSettings?: boolean;
  gcpMySqlSettings?: GcpMySqlSettings;
  timestreamSettings?: TimestreamSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyEndpointMessageSchema: Schema<ModifyEndpointMessage> = s.object<ModifyEndpointMessage>(
  {
    endpointArn: s.string(),
    endpointIdentifier: s.optional(s.string()),
    endpointType: s.optional(s.lazy(() => endpointTypeSchema)),
    engineName: s.optional(s.string()),
    username: s.optional(s.string()),
    password: s.optional(s.string()),
    serverName: s.optional(s.string()),
    port: s.optional(s.int()),
    databaseName: s.optional(s.string()),
    extraConnectionAttributes: s.optional(s.string()),
    certificateArn: s.optional(s.string()),
    sslMode: s.optional(s.lazy(() => sslModeVariantJbqikvSchema)),
    serviceAccessRoleArn: s.optional(s.string()),
    externalTableDefinition: s.optional(s.string()),
    dynamoDbSettings: s.optional(s.lazy(() => dynamoDbSettingsSchema)),
    s3Settings: s.optional(s.lazy(() => s3SettingsSchema)),
    dmsTransferSettings: s.optional(s.lazy(() => dmsTransferSettingsSchema)),
    mongoDbSettings: s.optional(s.lazy(() => mongoDbSettingsSchema)),
    kinesisSettings: s.optional(s.lazy(() => kinesisSettingsSchema)),
    kafkaSettings: s.optional(s.lazy(() => kafkaSettingsSchema)),
    elasticsearchSettings: s.optional(s.lazy(() => elasticsearchSettingsSchema)),
    neptuneSettings: s.optional(s.lazy(() => neptuneSettingsSchema)),
    redshiftSettings: s.optional(s.lazy(() => redshiftSettingsSchema)),
    postgreSqlSettings: s.optional(s.lazy(() => postgreSqlSettingsSchema)),
    mySqlSettings: s.optional(s.lazy(() => mySqlSettingsSchema)),
    oracleSettings: s.optional(s.lazy(() => oracleSettingsSchema)),
    sybaseSettings: s.optional(s.lazy(() => sybaseSettingsSchema)),
    microsoftSqlServerSettings: s.optional(s.lazy(() => microsoftSqlServerSettingsSchema)),
    ibmDb2Settings: s.optional(s.lazy(() => ibmDb2SettingsSchema)),
    docDbSettings: s.optional(s.lazy(() => docDbSettingsSchema)),
    redisSettings: s.optional(s.lazy(() => redisSettingsSchema)),
    exactSettings: s.optional(s.boolean()),
    gcpMySqlSettings: s.optional(s.lazy(() => gcpMySqlSettingsSchema)),
    timestreamSettings: s.optional(s.lazy(() => timestreamSettingsSchema)),
    _keysMap: {
      endpointArn: "EndpointArn",
      endpointIdentifier: "EndpointIdentifier",
      endpointType: "EndpointType",
      engineName: "EngineName",
      username: "Username",
      password: "Password",
      serverName: "ServerName",
      port: "Port",
      databaseName: "DatabaseName",
      extraConnectionAttributes: "ExtraConnectionAttributes",
      certificateArn: "CertificateArn",
      sslMode: "SslMode",
      serviceAccessRoleArn: "ServiceAccessRoleArn",
      externalTableDefinition: "ExternalTableDefinition",
      dynamoDbSettings: "DynamoDbSettings",
      s3Settings: "S3Settings",
      dmsTransferSettings: "DmsTransferSettings",
      mongoDbSettings: "MongoDbSettings",
      kinesisSettings: "KinesisSettings",
      kafkaSettings: "KafkaSettings",
      elasticsearchSettings: "ElasticsearchSettings",
      neptuneSettings: "NeptuneSettings",
      redshiftSettings: "RedshiftSettings",
      postgreSqlSettings: "PostgreSQLSettings",
      mySqlSettings: "MySQLSettings",
      oracleSettings: "OracleSettings",
      sybaseSettings: "SybaseSettings",
      microsoftSqlServerSettings: "MicrosoftSQLServerSettings",
      ibmDb2Settings: "IBMDb2Settings",
      docDbSettings: "DocDbSettings",
      redisSettings: "RedisSettings",
      exactSettings: "ExactSettings",
      gcpMySqlSettings: "GcpMySQLSettings",
      timestreamSettings: "TimestreamSettings",
    },
  },
  { additionalProperties: s.json() },
);
