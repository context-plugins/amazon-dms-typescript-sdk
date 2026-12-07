import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  migrationTypeReplicationTaskSchema,
  type MigrationTypeReplicationTask,
} from "./migration-type-replication-task.js";
import { replicationTaskStatsSchema, type ReplicationTaskStats } from "./replication-task-stats.js";

export type ReplicationTask = {
  /**
   * The user-assigned replication task identifier or name. Constraints: Must contain 1-255
   * alphanumeric characters or hyphens. First character must be a letter. Cannot end with a hyphen
   * or contain two consecutive hyphens.
   */
  replicationTaskIdentifier?: string;
  /** The Amazon Resource Name (ARN) that uniquely identifies the endpoint. */
  sourceEndpointArn?: string;
  /** The ARN that uniquely identifies the endpoint. */
  targetEndpointArn?: string;
  /** The ARN of the replication instance. */
  replicationInstanceArn?: string;
  /** The type of migration. */
  migrationType?: MigrationTypeReplicationTask;
  /** Table mappings specified in the task. */
  tableMappings?: string;
  /** The settings for the replication task. */
  replicationTaskSettings?: string;
  /**
   * The status of the replication task. This response parameter can return one of the following
   * values: "moving" – The task is being moved in response to running the MoveReplicationTask
   * operation. "creating" – The task is being created in response to running the
   * CreateReplicationTask operation. "deleting" – The task is being deleted in response to running
   * the DeleteReplicationTask operation. "failed" – The task failed to successfully complete the
   * database migration in response to running the StartReplicationTask operation. "failed-move" –
   * The task failed to move in response to running the MoveRepl
   */
  status?: string;
  /** The last error (failure) message generated for the replication task. */
  lastFailureMessage?: string;
  /**
   * The reason the replication task was stopped. This response parameter can return one of the
   * following values: "Stop Reason NORMAL" – The task completed successfully with no additional
   * information returned. "Stop Reason RECOVERABLE_ERROR" "Stop Reason FATAL_ERROR" "Stop Reason
   * FULL_LOAD_ONLY_FINISHED" – The task completed the full load phase. DMS applied cached changes
   * if you set StopTaskCachedChangesApplied to true. "Stop Reason STOPPED_AFTER_FULL_LOAD" – Full
   * load completed, with cached changes not applied "Stop Reason STOPPED_AFTER_CACHED_EVENTS" –
   * Full load completed, with cached changes app
   */
  stopReason?: string;
  /** The date the replication task was created. */
  replicationTaskCreationDate?: Date;
  /** The date the replication task is scheduled to start. */
  replicationTaskStartDate?: Date;
  /**
   * Indicates when you want a change data capture (CDC) operation to start. Use either
   * CdcStartPosition or CdcStartTime to specify when you want the CDC operation to start.
   * Specifying both values results in an error. The value can be in date, checkpoint, or LSN/SCN
   * format. Date Example: --cdc-start-position “2018-03-08T12:12:12” Checkpoint Example:
   * --cdc-start-position
   * "checkpoint:V1#27#mysql-bin-changelog.157832:1975:-1:2002:677883278264080:mysql-bin-changelog.157832:1876#0#0#*#0#93"
   * LSN Example: --cdc-start-position “mysql-bin-changelog.000024:373”
   */
  cdcStartPosition?: string;
  /**
   * Indicates when you want a change data capture (CDC) operation to stop. The value can be either
   * server time or commit time. Server time example: --cdc-stop-position
   * “server_time:2018-02-09T12:12:12” Commit time example: --cdc-stop-position
   * “commit_time:2018-02-09T12:12:12“
   */
  cdcStopPosition?: string;
  /**
   * Indicates the last checkpoint that occurred during a change data capture (CDC) operation. You
   * can provide this value to the CdcStartPosition parameter to start a CDC operation that begins
   * at that checkpoint.
   */
  recoveryCheckpoint?: string;
  /** The Amazon Resource Name (ARN) of the replication task. */
  replicationTaskArn?: string;
  replicationTaskStats?: ReplicationTaskStats;
  /**
   * Supplemental information that the task requires to migrate the data for certain source and
   * target endpoints. For more information, see Specifying Supplemental Data for Task Settings in
   * the Database Migration Service User Guide.
   */
  taskData?: string;
  /**
   * The ARN of the replication instance to which this task is moved in response to running the
   * MoveReplicationTask operation. Otherwise, this response parameter isn't a member of the
   * ReplicationTask object.
   */
  targetReplicationInstanceArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicationTaskSchema: Schema<ReplicationTask> = s.object<ReplicationTask>(
  {
    replicationTaskIdentifier: s.optional(s.string()),
    sourceEndpointArn: s.optional(s.string()),
    targetEndpointArn: s.optional(s.string()),
    replicationInstanceArn: s.optional(s.string()),
    migrationType: s.optional(s.lazy(() => migrationTypeReplicationTaskSchema)),
    tableMappings: s.optional(s.string()),
    replicationTaskSettings: s.optional(s.string()),
    status: s.optional(s.string()),
    lastFailureMessage: s.optional(s.string()),
    stopReason: s.optional(s.string()),
    replicationTaskCreationDate: s.optional(s.dateTime()),
    replicationTaskStartDate: s.optional(s.dateTime()),
    cdcStartPosition: s.optional(s.string()),
    cdcStopPosition: s.optional(s.string()),
    recoveryCheckpoint: s.optional(s.string()),
    replicationTaskArn: s.optional(s.string()),
    replicationTaskStats: s.optional(s.lazy(() => replicationTaskStatsSchema)),
    taskData: s.optional(s.string()),
    targetReplicationInstanceArn: s.optional(s.string()),
    _keysMap: {
      replicationTaskIdentifier: "ReplicationTaskIdentifier",
      sourceEndpointArn: "SourceEndpointArn",
      targetEndpointArn: "TargetEndpointArn",
      replicationInstanceArn: "ReplicationInstanceArn",
      migrationType: "MigrationType",
      tableMappings: "TableMappings",
      replicationTaskSettings: "ReplicationTaskSettings",
      status: "Status",
      lastFailureMessage: "LastFailureMessage",
      stopReason: "StopReason",
      replicationTaskCreationDate: "ReplicationTaskCreationDate",
      replicationTaskStartDate: "ReplicationTaskStartDate",
      cdcStartPosition: "CdcStartPosition",
      cdcStopPosition: "CdcStopPosition",
      recoveryCheckpoint: "RecoveryCheckpoint",
      replicationTaskArn: "ReplicationTaskArn",
      replicationTaskStats: "ReplicationTaskStats",
      taskData: "TaskData",
      targetReplicationInstanceArn: "TargetReplicationInstanceArn",
    },
  },
  { additionalProperties: s.json() },
);
