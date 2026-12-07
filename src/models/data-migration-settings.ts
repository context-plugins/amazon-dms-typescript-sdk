import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DataMigrationSettings = {
  /**
   * The number of parallel jobs that trigger parallel threads to unload the tables from the source,
   * and then load them to the target.
   */
  numberOfJobs?: number;
  /** Whether to enable CloudWatch logging for the data migration. */
  cloudwatchLogsEnabled?: boolean;
  /**
   * A JSON-formatted string that defines what objects to include and exclude from the migration.
   */
  selectionRules?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataMigrationSettingsSchema: Schema<DataMigrationSettings> = s.object<DataMigrationSettings>(
  {
    numberOfJobs: s.optional(s.int()),
    cloudwatchLogsEnabled: s.optional(s.boolean()),
    selectionRules: s.optional(s.string()),
    _keysMap: {
      numberOfJobs: "NumberOfJobs",
      cloudwatchLogsEnabled: "CloudwatchLogsEnabled",
      selectionRules: "SelectionRules",
    },
  },
  { additionalProperties: s.json() },
);
