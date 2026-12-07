import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { messageFormatSchema, type MessageFormat } from "./message-format.js";

export type KinesisSettings = {
  /** The Amazon Resource Name (ARN) for the Amazon Kinesis Data Streams endpoint. */
  streamArn?: string;
  /**
   * The output format for the records created on the endpoint. The message format is JSON (default)
   * or JSON_UNFORMATTED (a single line with no tab).
   */
  messageFormat?: MessageFormat;
  /**
   * The Amazon Resource Name (ARN) for the IAM role that DMS uses to write to the Kinesis data
   * stream. The role must allow the iam:PassRole action.
   */
  serviceAccessRoleArn?: string;
  /**
   * Provides detailed transaction information from the source database. This information includes a
   * commit timestamp, a log position, and values for transaction_id, previous transaction_id, and
   * transaction_record_id (the record offset within a transaction). The default is false.
   */
  includeTransactionDetails?: boolean;
  /**
   * Shows the partition value within the Kinesis message output, unless the partition type is
   * schema-table-type. The default is false.
   */
  includePartitionValue?: boolean;
  /**
   * Prefixes schema and table names to partition values, when the partition type is
   * primary-key-type. Doing this increases data distribution among Kinesis shards. For example,
   * suppose that a SysBench schema has thousands of tables and each table has only limited range
   * for a primary key. In this case, the same primary key is sent from thousands of tables to the
   * same shard, which causes throttling. The default is false.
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
   * column changes in the Kinesis message output. The default is false.
   */
  includeControlDetails?: boolean;
  /** Include NULL and empty columns for records migrated to the endpoint. The default is false. */
  includeNullAndEmpty?: boolean;
  /**
   * Set this optional parameter to true to avoid adding a '0x' prefix to raw data in hexadecimal
   * format. For example, by default, DMS adds a '0x' prefix to the LOB column type in hexadecimal
   * format moving from an Oracle source to an Amazon Kinesis target. Use the NoHexPrefix endpoint
   * setting to enable migration of RAW data type columns without adding the '0x' prefix.
   */
  noHexPrefix?: boolean;
  /** Specifies using the large integer value with Kinesis. */
  useLargeIntegerValue?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kinesisSettingsSchema: Schema<KinesisSettings> = s.object<KinesisSettings>(
  {
    streamArn: s.optional(s.string()),
    messageFormat: s.optional(s.lazy(() => messageFormatSchema)),
    serviceAccessRoleArn: s.optional(s.string()),
    includeTransactionDetails: s.optional(s.boolean()),
    includePartitionValue: s.optional(s.boolean()),
    partitionIncludeSchemaTable: s.optional(s.boolean()),
    includeTableAlterOperations: s.optional(s.boolean()),
    includeControlDetails: s.optional(s.boolean()),
    includeNullAndEmpty: s.optional(s.boolean()),
    noHexPrefix: s.optional(s.boolean()),
    useLargeIntegerValue: s.optional(s.boolean()),
    _keysMap: {
      streamArn: "StreamArn",
      messageFormat: "MessageFormat",
      serviceAccessRoleArn: "ServiceAccessRoleArn",
      includeTransactionDetails: "IncludeTransactionDetails",
      includePartitionValue: "IncludePartitionValue",
      partitionIncludeSchemaTable: "PartitionIncludeSchemaTable",
      includeTableAlterOperations: "IncludeTableAlterOperations",
      includeControlDetails: "IncludeControlDetails",
      includeNullAndEmpty: "IncludeNullAndEmpty",
      noHexPrefix: "NoHexPrefix",
      useLargeIntegerValue: "UseLargeIntegerValue",
    },
  },
  { additionalProperties: s.json() },
);
