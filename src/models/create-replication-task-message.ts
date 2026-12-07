import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { migrationTypeSchema, type MigrationType } from "./migration-type.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateReplicationTaskMessage = {
  /**
   * An identifier for the replication task. Constraints: Must contain 1-255 alphanumeric characters
   * or hyphens. First character must be a letter. Cannot end with a hyphen or contain two
   * consecutive hyphens.
   */
  replicationTaskIdentifier: string;
  /** An Amazon Resource Name (ARN) that uniquely identifies the source endpoint. */
  sourceEndpointArn: string;
  /** An Amazon Resource Name (ARN) that uniquely identifies the target endpoint. */
  targetEndpointArn: string;
  /** The Amazon Resource Name (ARN) of a replication instance. */
  replicationInstanceArn: string;
  /** The migration type. Valid values: full-load | cdc | full-load-and-cdc */
  migrationType: MigrationType;
  /**
   * The table mappings for the task, in JSON format. For more information, see Using Table Mapping
   * to Specify Task Settings in the Database Migration Service User Guide.
   */
  tableMappings: string;
  /**
   * Overall settings for the task, in JSON format. For more information, see Specifying Task
   * Settings for Database Migration Service Tasks in the Database Migration Service User Guide.
   */
  replicationTaskSettings?: string;
  /**
   * Indicates the start time for a change data capture (CDC) operation. Use either CdcStartTime or
   * CdcStartPosition to specify when you want a CDC operation to start. Specifying both values
   * results in an error. Timestamp Example: --cdc-start-time “2018-03-08T12:12:12”
   */
  cdcStartTime?: Date;
  /**
   * Indicates when you want a change data capture (CDC) operation to start. Use either
   * CdcStartPosition or CdcStartTime to specify when you want a CDC operation to start. Specifying
   * both values results in an error. The value can be in date, checkpoint, or LSN/SCN format. Date
   * Example: --cdc-start-position “2018-03-08T12:12:12” Checkpoint Example: --cdc-start-position
   * "checkpoint:V1#27#mysql-bin-changelog.157832:1975:-1:2002:677883278264080:mysql-bin-changelog.157832:1876#0#0#*#0#93"
   * LSN Example: --cdc-start-position “mysql-bin-changelog.000024:373” When you use this task
   * setting with a source Post
   */
  cdcStartPosition?: string;
  /**
   * Indicates when you want a change data capture (CDC) operation to stop. The value can be either
   * server time or commit time. Server time example: --cdc-stop-position
   * “server_time:2018-02-09T12:12:12” Commit time example: --cdc-stop-position
   * “commit_time:2018-02-09T12:12:12“
   */
  cdcStopPosition?: string;
  /** One or more tags to be assigned to the replication task. */
  tags?: Tag[];
  /**
   * Supplemental information that the task requires to migrate the data for certain source and
   * target endpoints. For more information, see Specifying Supplemental Data for Task Settings in
   * the Database Migration Service User Guide.
   */
  taskData?: string;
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createReplicationTaskMessageSchema: Schema<CreateReplicationTaskMessage> =
  s.object<CreateReplicationTaskMessage>(
    {
      replicationTaskIdentifier: s.string(),
      sourceEndpointArn: s.string(),
      targetEndpointArn: s.string(),
      replicationInstanceArn: s.string(),
      migrationType: migrationTypeSchema,
      tableMappings: s.string(),
      replicationTaskSettings: s.optional(s.string()),
      cdcStartTime: s.optional(s.dateTime()),
      cdcStartPosition: s.optional(s.string()),
      cdcStopPosition: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      taskData: s.optional(s.string()),
      resourceIdentifier: s.optional(s.string()),
      _keysMap: {
        replicationTaskIdentifier: "ReplicationTaskIdentifier",
        sourceEndpointArn: "SourceEndpointArn",
        targetEndpointArn: "TargetEndpointArn",
        replicationInstanceArn: "ReplicationInstanceArn",
        migrationType: "MigrationType",
        tableMappings: "TableMappings",
        replicationTaskSettings: "ReplicationTaskSettings",
        cdcStartTime: "CdcStartTime",
        cdcStartPosition: "CdcStartPosition",
        cdcStopPosition: "CdcStopPosition",
        tags: "Tags",
        taskData: "TaskData",
        resourceIdentifier: "ResourceIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
