import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataMigrationTypeSchema, type DataMigrationType } from "./data-migration-type.js";
import { sourceDataSettingSchema, type SourceDataSetting } from "./source-data-setting.js";
import { tagSchema, type Tag } from "./tag.js";
import { targetDataSettingSchema, type TargetDataSetting } from "./target-data-setting.js";

export type CreateDataMigrationMessage = {
  /**
   * A user-friendly name for the data migration. Data migration names have the following
   * constraints: Must begin with a letter, and can only contain ASCII letters, digits, and hyphens.
   * Can't end with a hyphen or contain two consecutive hyphens. Length must be from 1 to 255
   * characters.
   */
  dataMigrationName?: string;
  /** An identifier for the migration project. */
  migrationProjectIdentifier: string;
  /**
   * Specifies if the data migration is full-load only, change data capture (CDC) only, or full-load
   * and CDC.
   */
  dataMigrationType: DataMigrationType;
  /**
   * The Amazon Resource Name (ARN) for the service access role that you want to use to create the
   * data migration.
   */
  serviceAccessRoleArn: string;
  /** Specifies whether to enable CloudWatch logs for the data migration. */
  enableCloudwatchLogs?: boolean;
  /** Specifies information about the source data provider. */
  sourceDataSettings?: SourceDataSetting[];
  /** Specifies information about the target data provider. */
  targetDataSettings?: TargetDataSetting[];
  /**
   * The number of parallel jobs that trigger parallel threads to unload the tables from the source,
   * and then load them to the target.
   */
  numberOfJobs?: number;
  /** One or more tags to be assigned to the data migration. */
  tags?: Tag[];
  /**
   * An optional JSON string specifying what tables, views, and schemas to include or exclude from
   * the migration.
   */
  selectionRules?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDataMigrationMessageSchema: Schema<CreateDataMigrationMessage> =
  s.object<CreateDataMigrationMessage>(
    {
      dataMigrationName: s.optional(s.string()),
      migrationProjectIdentifier: s.string(),
      dataMigrationType: dataMigrationTypeSchema,
      serviceAccessRoleArn: s.string(),
      enableCloudwatchLogs: s.optional(s.boolean()),
      sourceDataSettings: s.optional(s.array(s.lazy(() => sourceDataSettingSchema))),
      targetDataSettings: s.optional(s.array(s.lazy(() => targetDataSettingSchema))),
      numberOfJobs: s.optional(s.int()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      selectionRules: s.optional(s.string()),
      _keysMap: {
        dataMigrationName: "DataMigrationName",
        migrationProjectIdentifier: "MigrationProjectIdentifier",
        dataMigrationType: "DataMigrationType",
        serviceAccessRoleArn: "ServiceAccessRoleArn",
        enableCloudwatchLogs: "EnableCloudwatchLogs",
        sourceDataSettings: "SourceDataSettings",
        targetDataSettings: "TargetDataSettings",
        numberOfJobs: "NumberOfJobs",
        tags: "Tags",
        selectionRules: "SelectionRules",
      },
    },
    { additionalProperties: s.json() },
  );
