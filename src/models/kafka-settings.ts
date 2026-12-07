import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { messageFormatSchema, type MessageFormat } from "./message-format.js";
import { saslMechanismSchema, type SaslMechanism } from "./sasl-mechanism.js";
import { securityProtocolSchema, type SecurityProtocol } from "./security-protocol.js";
import {
  sslEndpointIdentificationAlgorithmSchema,
  type SslEndpointIdentificationAlgorithm,
} from "./ssl-endpoint-identification-algorithm.js";

export type KafkaSettings = {
  /**
   * A comma-separated list of one or more broker locations in your Kafka cluster that host your
   * Kafka instance. Specify each broker location in the form broker-hostname-or-ip:port . For
   * example, "ec2-12-345-678-901.compute-1.amazonaws.com:2345". For more information and examples
   * of specifying a list of broker locations, see Using Apache Kafka as a target for Database
   * Migration Service in the Database Migration Service User Guide.
   */
  broker?: string;
  /**
   * The topic to which you migrate the data. If you don't specify a topic, DMS specifies
   * "kafka-default-topic" as the migration topic.
   */
  topic?: string;
  /**
   * The output format for the records created on the endpoint. The message format is JSON (default)
   * or JSON_UNFORMATTED (a single line with no tab).
   */
  messageFormat?: MessageFormat;
  /**
   * Provides detailed transaction information from the source database. This information includes a
   * commit timestamp, a log position, and values for transaction_id, previous transaction_id, and
   * transaction_record_id (the record offset within a transaction). The default is false.
   */
  includeTransactionDetails?: boolean;
  /**
   * Shows the partition value within the Kafka message output unless the partition type is
   * schema-table-type. The default is false.
   */
  includePartitionValue?: boolean;
  /**
   * Prefixes schema and table names to partition values, when the partition type is
   * primary-key-type. Doing this increases data distribution among Kafka partitions. For example,
   * suppose that a SysBench schema has thousands of tables and each table has only limited range
   * for a primary key. In this case, the same primary key is sent from thousands of tables to the
   * same partition, which causes throttling. The default is false.
   */
  partitionIncludeSchemaTable?: boolean;
  /**
   * Includes any data definition language (DDL) operations that change the table in the control
   * data, such as rename-table, drop-table, add-column, drop-column, and rename-column. The default
   * is false.
   */
  includeTableAlterOperations?: boolean;
  /**
   * Shows detailed control information for table definition, column definition, and table and
   * column changes in the Kafka message output. The default is false.
   */
  includeControlDetails?: boolean;
  /** The maximum size in bytes for records created on the endpoint The default is 1,000,000. */
  messageMaxBytes?: number;
  /** Include NULL and empty columns for records migrated to the endpoint. The default is false. */
  includeNullAndEmpty?: boolean;
  /**
   * Set secure connection to a Kafka target endpoint using Transport Layer Security (TLS). Options
   * include ssl-encryption, ssl-authentication, and sasl-ssl. sasl-ssl requires SaslUsername and
   * SaslPassword.
   */
  securityProtocol?: SecurityProtocol;
  /**
   * The Amazon Resource Name (ARN) of the client certificate used to securely connect to a Kafka
   * target endpoint.
   */
  sslClientCertificateArn?: string;
  /**
   * The Amazon Resource Name (ARN) for the client private key used to securely connect to a Kafka
   * target endpoint.
   */
  sslClientKeyArn?: string;
  /**
   * The password for the client private key used to securely connect to a Kafka target endpoint.
   */
  sslClientKeyPassword?: string;
  /**
   * The Amazon Resource Name (ARN) for the private certificate authority (CA) cert that DMS uses to
   * securely connect to your Kafka target endpoint.
   */
  sslCaCertificateArn?: string;
  /**
   * The secure user name you created when you first set up your MSK cluster to validate a client
   * identity and make an encrypted connection between server and client using SASL-SSL
   * authentication.
   */
  saslUsername?: string;
  /**
   * The secure password you created when you first set up your MSK cluster to validate a client
   * identity and make an encrypted connection between server and client using SASL-SSL
   * authentication.
   */
  saslPassword?: string;
  /**
   * Set this optional parameter to true to avoid adding a '0x' prefix to raw data in hexadecimal
   * format. For example, by default, DMS adds a '0x' prefix to the LOB column type in hexadecimal
   * format moving from an Oracle source to a Kafka target. Use the NoHexPrefix endpoint setting to
   * enable migration of RAW data type columns without adding the '0x' prefix.
   */
  noHexPrefix?: boolean;
  /**
   * For SASL/SSL authentication, DMS supports the SCRAM-SHA-512 mechanism by default. DMS versions
   * 3.5.0 and later also support the PLAIN mechanism. To use the PLAIN mechanism, set this
   * parameter to PLAIN.
   */
  saslMechanism?: SaslMechanism;
  /**
   * Sets hostname verification for the certificate. This setting is supported in DMS version 3.5.1
   * and later.
   */
  sslEndpointIdentificationAlgorithm?: SslEndpointIdentificationAlgorithm;
  /** Specifies using the large integer value with Kafka. */
  useLargeIntegerValue?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kafkaSettingsSchema: Schema<KafkaSettings> = s.object<KafkaSettings>(
  {
    broker: s.optional(s.string()),
    topic: s.optional(s.string()),
    messageFormat: s.optional(s.lazy(() => messageFormatSchema)),
    includeTransactionDetails: s.optional(s.boolean()),
    includePartitionValue: s.optional(s.boolean()),
    partitionIncludeSchemaTable: s.optional(s.boolean()),
    includeTableAlterOperations: s.optional(s.boolean()),
    includeControlDetails: s.optional(s.boolean()),
    messageMaxBytes: s.optional(s.int()),
    includeNullAndEmpty: s.optional(s.boolean()),
    securityProtocol: s.optional(s.lazy(() => securityProtocolSchema)),
    sslClientCertificateArn: s.optional(s.string()),
    sslClientKeyArn: s.optional(s.string()),
    sslClientKeyPassword: s.optional(s.string()),
    sslCaCertificateArn: s.optional(s.string()),
    saslUsername: s.optional(s.string()),
    saslPassword: s.optional(s.string()),
    noHexPrefix: s.optional(s.boolean()),
    saslMechanism: s.optional(s.lazy(() => saslMechanismSchema)),
    sslEndpointIdentificationAlgorithm: s.optional(s.lazy(() => sslEndpointIdentificationAlgorithmSchema)),
    useLargeIntegerValue: s.optional(s.boolean()),
    _keysMap: {
      broker: "Broker",
      topic: "Topic",
      messageFormat: "MessageFormat",
      includeTransactionDetails: "IncludeTransactionDetails",
      includePartitionValue: "IncludePartitionValue",
      partitionIncludeSchemaTable: "PartitionIncludeSchemaTable",
      includeTableAlterOperations: "IncludeTableAlterOperations",
      includeControlDetails: "IncludeControlDetails",
      messageMaxBytes: "MessageMaxBytes",
      includeNullAndEmpty: "IncludeNullAndEmpty",
      securityProtocol: "SecurityProtocol",
      sslClientCertificateArn: "SslClientCertificateArn",
      sslClientKeyArn: "SslClientKeyArn",
      sslClientKeyPassword: "SslClientKeyPassword",
      sslCaCertificateArn: "SslCaCertificateArn",
      saslUsername: "SaslUsername",
      saslPassword: "SaslPassword",
      noHexPrefix: "NoHexPrefix",
      saslMechanism: "SaslMechanism",
      sslEndpointIdentificationAlgorithm: "SslEndpointIdentificationAlgorithm",
      useLargeIntegerValue: "UseLargeIntegerValue",
    },
  },
  { additionalProperties: s.json() },
);
