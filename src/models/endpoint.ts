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
import { lakehouseSettingsSchema, type LakehouseSettings } from "./lakehouse-settings.js";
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

export type Endpoint = {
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
   * "oracle", "postgres", "mariadb", "aurora", "aurora-postgresql", "redshift",
   * "redshift-serverless", "s3", "db2", "db2-zos", "azuredb", "sybase", "dynamodb", "mongodb",
   * "kinesis", "kafka", "elasticsearch", "documentdb", "sqlserver", "neptune", and "babelfish".
   */
  engineName?: string;
  /**
   * The expanded name for the engine name. For example, if the EngineName parameter is "aurora",
   * this value would be "Amazon Aurora MySQL".
   */
  engineDisplayName?: string;
  /** The user name used to connect to the endpoint. */
  username?: string;
  /** The name of the server at the endpoint. */
  serverName?: string;
  /** The port value used to access the endpoint. */
  port?: number;
  /** The name of the database at the endpoint. */
  databaseName?: string;
  /** Additional connection attributes used to connect to the endpoint. */
  extraConnectionAttributes?: string;
  /** The status of the endpoint. */
  status?: string;
  /**
   * An KMS key identifier that is used to encrypt the connection parameters for the endpoint. If
   * you don't specify a value for the KmsKeyId parameter, then DMS uses your default encryption
   * key. KMS creates the default encryption key for your Amazon Web Services account. Your Amazon
   * Web Services account has a different default encryption key for each Amazon Web Services
   * Region.
   */
  kmsKeyId?: string;
  /** The Amazon Resource Name (ARN) string that uniquely identifies the endpoint. */
  endpointArn?: string;
  /** The Amazon Resource Name (ARN) used for SSL connection to the endpoint. */
  certificateArn?: string;
  /** The SSL mode used to connect to the endpoint. The default value is none. */
  sslMode?: SslModeVariantJbqikv;
  /**
   * The Amazon Resource Name (ARN) used by the service to access the IAM role. The role must allow
   * the iam:PassRole action.
   */
  serviceAccessRoleArn?: string;
  /** The external table definition. */
  externalTableDefinition?: string;
  /**
   * Value returned by a call to CreateEndpoint that can be used for cross-account validation. Use
   * it on a subsequent call to CreateEndpoint to create the endpoint with a cross-account.
   */
  externalId?: string;
  /**
   * Indicates whether the endpoint is read-only. When set to true, this endpoint is managed by DMS
   * as part of a zero-ETL integration and cannot be modified or deleted directly. You can only
   * modify or delete read-only endpoints through their associated zero-ETL integration.
   */
  isReadOnly?: boolean;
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
  gcpMySqlSettings?: GcpMySqlSettings;
  timestreamSettings?: TimestreamSettings;
  lakehouseSettings?: LakehouseSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const endpointSchema: Schema<Endpoint> = s.object<Endpoint>(
  {
    endpointIdentifier: s.optional(s.string()),
    endpointType: s.optional(s.lazy(() => endpointTypeSchema)),
    engineName: s.optional(s.string()),
    engineDisplayName: s.optional(s.string()),
    username: s.optional(s.string()),
    serverName: s.optional(s.string()),
    port: s.optional(s.int()),
    databaseName: s.optional(s.string()),
    extraConnectionAttributes: s.optional(s.string()),
    status: s.optional(s.string()),
    kmsKeyId: s.optional(s.string()),
    endpointArn: s.optional(s.string()),
    certificateArn: s.optional(s.string()),
    sslMode: s.optional(s.lazy(() => sslModeVariantJbqikvSchema)),
    serviceAccessRoleArn: s.optional(s.string()),
    externalTableDefinition: s.optional(s.string()),
    externalId: s.optional(s.string()),
    isReadOnly: s.optional(s.boolean()),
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
    gcpMySqlSettings: s.optional(s.lazy(() => gcpMySqlSettingsSchema)),
    timestreamSettings: s.optional(s.lazy(() => timestreamSettingsSchema)),
    lakehouseSettings: s.optional(s.lazy(() => lakehouseSettingsSchema)),
    _keysMap: {
      endpointIdentifier: "EndpointIdentifier",
      endpointType: "EndpointType",
      engineName: "EngineName",
      engineDisplayName: "EngineDisplayName",
      username: "Username",
      serverName: "ServerName",
      port: "Port",
      databaseName: "DatabaseName",
      extraConnectionAttributes: "ExtraConnectionAttributes",
      status: "Status",
      kmsKeyId: "KmsKeyId",
      endpointArn: "EndpointArn",
      certificateArn: "CertificateArn",
      sslMode: "SslMode",
      serviceAccessRoleArn: "ServiceAccessRoleArn",
      externalTableDefinition: "ExternalTableDefinition",
      externalId: "ExternalId",
      isReadOnly: "IsReadOnly",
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
      gcpMySqlSettings: "GcpMySQLSettings",
      timestreamSettings: "TimestreamSettings",
      lakehouseSettings: "LakehouseSettings",
    },
  },
  { additionalProperties: s.json() },
);
