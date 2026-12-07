import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReplicationTaskStats = {
  /** The percent complete for the full load migration task. */
  fullLoadProgressPercent?: number;
  /** The elapsed time of the task, in milliseconds. */
  elapsedTimeMillis?: number;
  /** The number of tables loaded for this task. */
  tablesLoaded?: number;
  /** The number of tables currently loading for this task. */
  tablesLoading?: number;
  /** The number of tables queued for this task. */
  tablesQueued?: number;
  /** The number of errors that have occurred during this task. */
  tablesErrored?: number;
  /** The date the replication task was started either with a fresh start or a target reload. */
  freshStartDate?: Date;
  /**
   * The date the replication task was started either with a fresh start or a resume. For more
   * information, see StartReplicationTaskType.
   */
  startDate?: Date;
  /** The date the replication task was stopped. */
  stopDate?: Date;
  /** The date the replication task full load was started. */
  fullLoadStartDate?: Date;
  /** The date the replication task full load was completed. */
  fullLoadFinishDate?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicationTaskStatsSchema: Schema<ReplicationTaskStats> = s.object<ReplicationTaskStats>(
  {
    fullLoadProgressPercent: s.optional(s.int()),
    elapsedTimeMillis: s.optional(s.int()),
    tablesLoaded: s.optional(s.int()),
    tablesLoading: s.optional(s.int()),
    tablesQueued: s.optional(s.int()),
    tablesErrored: s.optional(s.int()),
    freshStartDate: s.optional(s.dateTime()),
    startDate: s.optional(s.dateTime()),
    stopDate: s.optional(s.dateTime()),
    fullLoadStartDate: s.optional(s.dateTime()),
    fullLoadFinishDate: s.optional(s.dateTime()),
    _keysMap: {
      fullLoadProgressPercent: "FullLoadProgressPercent",
      elapsedTimeMillis: "ElapsedTimeMillis",
      tablesLoaded: "TablesLoaded",
      tablesLoading: "TablesLoading",
      tablesQueued: "TablesQueued",
      tablesErrored: "TablesErrored",
      freshStartDate: "FreshStartDate",
      startDate: "StartDate",
      stopDate: "StopDate",
      fullLoadStartDate: "FullLoadStartDate",
      fullLoadFinishDate: "FullLoadFinishDate",
    },
  },
  { additionalProperties: s.json() },
);
