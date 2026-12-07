import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataMigrationTypeModifyDataMigrationMessageSchema,
  type DataMigrationTypeModifyDataMigrationMessage,
} from "./data-migration-type-modify-data-migration-message.js";
import { sourceDataSettingSchema, type SourceDataSetting } from "./source-data-setting.js";
import { targetDataSettingSchema, type TargetDataSetting } from "./target-data-setting.js";

export type ModifyDataMigrationMessage = {
  /** The identifier (name or ARN) of the data migration to modify. */
  dataMigrationIdentifier: string;
  /** The new name for the data migration. */
  dataMigrationName?: string;
  /** Whether to enable Cloudwatch logs for the data migration. */
  enableCloudwatchLogs?: boolean;
  /** The new service access role ARN for the data migration. */
  serviceAccessRoleArn?: string;
  /** The new migration type for the data migration. */
  dataMigrationType?: DataMigrationTypeModifyDataMigrationMessage;
  /** The new information about the source data provider for the data migration. */
  sourceDataSettings?: SourceDataSetting[];
  /** The new information about the target data provider for the data migration. */
  targetDataSettings?: TargetDataSetting[];
  /**
   * The number of parallel jobs that trigger parallel threads to unload the tables from the source,
   * and then load them to the target.
   */
  numberOfJobs?: number;
  /**
   * A JSON-formatted string that defines what objects to include and exclude from the migration.
   */
  selectionRules?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyDataMigrationMessageSchema: Schema<ModifyDataMigrationMessage> =
  s.object<ModifyDataMigrationMessage>(
    {
      dataMigrationIdentifier: s.string(),
      dataMigrationName: s.optional(s.string()),
      enableCloudwatchLogs: s.optional(s.boolean()),
      serviceAccessRoleArn: s.optional(s.string()),
      dataMigrationType: s.optional(s.lazy(() => dataMigrationTypeModifyDataMigrationMessageSchema)),
      sourceDataSettings: s.optional(s.array(s.lazy(() => sourceDataSettingSchema))),
      targetDataSettings: s.optional(s.array(s.lazy(() => targetDataSettingSchema))),
      numberOfJobs: s.optional(s.int()),
      selectionRules: s.optional(s.string()),
      _keysMap: {
        dataMigrationIdentifier: "DataMigrationIdentifier",
        dataMigrationName: "DataMigrationName",
        enableCloudwatchLogs: "EnableCloudwatchLogs",
        serviceAccessRoleArn: "ServiceAccessRoleArn",
        dataMigrationType: "DataMigrationType",
        sourceDataSettings: "SourceDataSettings",
        targetDataSettings: "TargetDataSettings",
        numberOfJobs: "NumberOfJobs",
        selectionRules: "SelectionRules",
      },
    },
    { additionalProperties: s.json() },
  );
