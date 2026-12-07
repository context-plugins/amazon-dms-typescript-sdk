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
import { sslModeSchema, type SslMode } from "./ssl-mode.js";
import { sybaseSettingsSchema, type SybaseSettings } from "./sybase-settings.js";
import { tagSchema, type Tag } from "./tag.js";
import { timestreamSettingsSchema, type TimestreamSettings } from "./timestream-settings.js";

export type CreateEndpointMessage = {
  /**
   * The database endpoint identifier. Identifiers must begin with a letter and must contain only
   * ASCII letters, digits, and hyphens. They can't end with a hyphen, or contain two consecutive
   * hyphens.
   */
  endpointIdentifier: string;
  /** The type of endpoint. Valid values are source and target. */
  endpointType: EndpointType;
  /**
   * The type of engine for the endpoint. Valid values, depending on the EndpointType value, include
   * "mysql", "oracle", "postgres", "mariadb", "aurora", "aurora-postgresql", "opensearch",
   * "redshift", "s3", "db2", "db2-zos", "azuredb", "sybase", "dynamodb", "mongodb", "kinesis",
   * "kafka", "elasticsearch", "docdb", "sqlserver", "neptune", "babelfish", redshift-serverless,
   * aurora-serverless, aurora-postgresql-serverless, gcp-mysql, azure-sql-managed-instance, redis,
   * dms-transfer.
   */
  engineName: string;
  /** The user name to be used to log in to the endpoint database. */
  username?: string;
  /** The password to be used to log in to the endpoint database. */
  password?: string;
  /** The name of the server where the endpoint database resides. */
  serverName?: string;
  /** The port used by the endpoint database. */
  port?: number;
  /**
   * The name of the endpoint database. For a MySQL source or target endpoint, do not specify
   * DatabaseName. To migrate to a specific database, use this setting and targetDbType.
   */
  databaseName?: string;
  /**
   * Additional attributes associated with the connection. Each attribute is specified as a
   * name-value pair associated by an equal sign (=). Multiple attributes are separated by a
   * semicolon (;) with no additional white space. For information on the attributes available for
   * connecting your source or target endpoint, see Working with DMS Endpoints in the Database
   * Migration Service User Guide.
   */
  extraConnectionAttributes?: string;
  /**
   * An KMS key identifier that is used to encrypt the connection parameters for the endpoint. If
   * you don't specify a value for the KmsKeyId parameter, then DMS uses your default encryption
   * key. KMS creates the default encryption key for your Amazon Web Services account. Your Amazon
   * Web Services account has a different default encryption key for each Amazon Web Services
   * Region.
   */
  kmsKeyId?: string;
  /** One or more tags to be assigned to the endpoint. */
  tags?: Tag[];
  /** The Amazon Resource Name (ARN) for the certificate. */
  certificateArn?: string;
  /** The Secure Sockets Layer (SSL) mode to use for the SSL connection. The default is none */
  sslMode?: SslMode;
  /**
   * The Amazon Resource Name (ARN) for the service access role that you want to use to create the
   * endpoint. The role must allow the iam:PassRole action.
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
  /**
   * A friendly name for the resource identifier at the end of the EndpointArn response parameter
   * that is returned in the created Endpoint object. The value for this parameter can have up to 31
   * characters. It can contain only ASCII letters, digits, and hyphen ('-'). Also, it can't end
   * with a hyphen or contain two consecutive hyphens, and can only begin with a letter, such as
   * Example-App-ARN1. For example, this value might result in the EndpointArn value
   * arn:aws:dms:eu-west-1:012345678901:rep:Example-App-ARN1. If you don't specify a
   * ResourceIdentifier value, DMS generates a default identifier value
   */
  resourceIdentifier?: string;
  docDbSettings?: DocDbSettings;
  redisSettings?: RedisSettings;
  gcpMySqlSettings?: GcpMySqlSettings;
  timestreamSettings?: TimestreamSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createEndpointMessageSchema: Schema<CreateEndpointMessage> = s.object<CreateEndpointMessage>(
  {
    endpointIdentifier: s.string(),
    endpointType: endpointTypeSchema,
    engineName: s.string(),
    username: s.optional(s.string()),
    password: s.optional(s.string()),
    serverName: s.optional(s.string()),
    port: s.optional(s.int()),
    databaseName: s.optional(s.string()),
    extraConnectionAttributes: s.optional(s.string()),
    kmsKeyId: s.optional(s.string()),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    certificateArn: s.optional(s.string()),
    sslMode: s.optional(s.lazy(() => sslModeSchema)),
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
    resourceIdentifier: s.optional(s.string()),
    docDbSettings: s.optional(s.lazy(() => docDbSettingsSchema)),
    redisSettings: s.optional(s.lazy(() => redisSettingsSchema)),
    gcpMySqlSettings: s.optional(s.lazy(() => gcpMySqlSettingsSchema)),
    timestreamSettings: s.optional(s.lazy(() => timestreamSettingsSchema)),
    _keysMap: {
      endpointIdentifier: "EndpointIdentifier",
      endpointType: "EndpointType",
      engineName: "EngineName",
      username: "Username",
      password: "Password",
      serverName: "ServerName",
      port: "Port",
      databaseName: "DatabaseName",
      extraConnectionAttributes: "ExtraConnectionAttributes",
      kmsKeyId: "KmsKeyId",
      tags: "Tags",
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
      resourceIdentifier: "ResourceIdentifier",
      docDbSettings: "DocDbSettings",
      redisSettings: "RedisSettings",
      gcpMySqlSettings: "GcpMySQLSettings",
      timestreamSettings: "TimestreamSettings",
    },
  },
  { additionalProperties: s.json() },
);
