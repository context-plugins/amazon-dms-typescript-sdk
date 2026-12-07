import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  startReplicationTaskTypeSchema,
  type StartReplicationTaskType,
} from "./start-replication-task-type.js";

export type StartReplicationTaskMessage = {
  /** The Amazon Resource Name (ARN) of the replication task to be started. */
  replicationTaskArn: string;
  /**
   * The type of replication task to start. start-replication is the only valid action that can be
   * used for the first time a task with the migration type of full-loadfull-load, full-load-and-cdc
   * or cdc is run. Any other action used for the first time on a given task, such as
   * resume-processing and reload-target will result in data errors. You can also use ReloadTables
   * to reload specific tables that failed during migration instead of restarting the task. For a
   * full-load task, the resume-processing option will reload any tables that were partially loaded
   * or not yet loaded during the full load phase. F
   */
  startReplicationTaskType: StartReplicationTaskType;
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startReplicationTaskMessageSchema: Schema<StartReplicationTaskMessage> =
  s.object<StartReplicationTaskMessage>(
    {
      replicationTaskArn: s.string(),
      startReplicationTaskType: startReplicationTaskTypeSchema,
      cdcStartTime: s.optional(s.dateTime()),
      cdcStartPosition: s.optional(s.string()),
      cdcStopPosition: s.optional(s.string()),
      _keysMap: {
        replicationTaskArn: "ReplicationTaskArn",
        startReplicationTaskType: "StartReplicationTaskType",
        cdcStartTime: "CdcStartTime",
        cdcStartPosition: "CdcStartPosition",
        cdcStopPosition: "CdcStopPosition",
      },
    },
    { additionalProperties: s.json() },
  );
