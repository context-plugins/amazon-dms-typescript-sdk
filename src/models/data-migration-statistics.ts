import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataMigrationStatistics = {
  /** The number of tables loaded in the current data migration run. */
  tablesLoaded?: number;
  /** The elapsed duration of the data migration run. */
  elapsedTimeMillis?: number;
  /** The data migration's table loading progress. */
  tablesLoading?: number;
  /** The data migration's progress in the full-load migration phase. */
  fullLoadPercentage?: number;
  /** The current latency of the change data capture (CDC) operation. */
  cdcLatency?: number;
  /** The number of tables that are waiting for processing. */
  tablesQueued?: number;
  /** The number of tables that DMS failed to process. */
  tablesErrored?: number;
  /** The time when the migration started. */
  startTime?: Date;
  /** The time when the migration stopped or failed. */
  stopTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataMigrationStatisticsSchema: Schema<DataMigrationStatistics> =
  s.object<DataMigrationStatistics>(
    {
      tablesLoaded: s.optional(s.int()),
      elapsedTimeMillis: s.optional(s.int()),
      tablesLoading: s.optional(s.int()),
      fullLoadPercentage: s.optional(s.int()),
      cdcLatency: s.optional(s.int()),
      tablesQueued: s.optional(s.int()),
      tablesErrored: s.optional(s.int()),
      startTime: s.optional(s.dateTime()),
      stopTime: s.optional(s.dateTime()),
      _keysMap: {
        tablesLoaded: "TablesLoaded",
        elapsedTimeMillis: "ElapsedTimeMillis",
        tablesLoading: "TablesLoading",
        fullLoadPercentage: "FullLoadPercentage",
        cdcLatency: "CDCLatency",
        tablesQueued: "TablesQueued",
        tablesErrored: "TablesErrored",
        startTime: "StartTime",
        stopTime: "StopTime",
      },
    },
    { additionalProperties: s.json() },
  );
