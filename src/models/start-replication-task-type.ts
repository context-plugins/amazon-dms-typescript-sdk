import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of replication task to start. start-replication is the only valid action that can be
 * used for the first time a task with the migration type of full-loadfull-load, full-load-and-cdc
 * or cdc is run. Any other action used for the first time on a given task, such as
 * resume-processing and reload-target will result in data errors. You can also use ReloadTables to
 * reload specific tables that failed during migration instead of restarting the task. For a
 * full-load task, the resume-processing option will reload any tables that were partially loaded or
 * not yet loaded during the full load phase. F
 */
export const StartReplicationTaskType = {
  StartReplication: "start-replication",
  ResumeProcessing: "resume-processing",
  ReloadTarget: "reload-target",
} as const;
export type StartReplicationTaskType =
  | (typeof StartReplicationTaskType)[keyof typeof StartReplicationTaskType]
  | (string & {});

export const startReplicationTaskTypeSchema: EnumSchema<StartReplicationTaskType> =
  s.enumOf<StartReplicationTaskType>(StartReplicationTaskType);
