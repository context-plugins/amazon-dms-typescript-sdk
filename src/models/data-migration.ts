import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataMigrationSettingsSchema, type DataMigrationSettings } from "./data-migration-settings.js";
import { dataMigrationStatisticsSchema, type DataMigrationStatistics } from "./data-migration-statistics.js";
import {
  dataMigrationTypeDataMigrationSchema,
  type DataMigrationTypeDataMigration,
} from "./data-migration-type-data-migration.js";
import { sourceDataSettingSchema, type SourceDataSetting } from "./source-data-setting.js";
import { targetDataSettingSchema, type TargetDataSetting } from "./target-data-setting.js";

export type DataMigration = {
  /** The user-friendly name for the data migration. */
  dataMigrationName?: string;
  /** The Amazon Resource Name (ARN) that identifies this replication. */
  dataMigrationArn?: string;
  /** The UTC time when DMS created the data migration. */
  dataMigrationCreateTime?: Date;
  /** The UTC time when DMS started the data migration. */
  dataMigrationStartTime?: Date;
  /** The UTC time when data migration ended. */
  dataMigrationEndTime?: Date;
  /** The IAM role that the data migration uses to access Amazon Web Services resources. */
  serviceAccessRoleArn?: string;
  /** The Amazon Resource Name (ARN) of the data migration's associated migration project. */
  migrationProjectArn?: string;
  /**
   * Specifies whether the data migration is full-load only, change data capture (CDC) only, or
   * full-load and CDC.
   */
  dataMigrationType?: DataMigrationTypeDataMigration;
  dataMigrationSettings?: DataMigrationSettings;
  /** Specifies information about the data migration's source data provider. */
  sourceDataSettings?: SourceDataSetting[];
  /** Specifies information about the data migration's target data provider. */
  targetDataSettings?: TargetDataSetting[];
  dataMigrationStatistics?: DataMigrationStatistics;
  /** The current status of the data migration. */
  dataMigrationStatus?: string;
  /** The IP addresses of the endpoints for the data migration. */
  publicIpAddresses?: string[];
  /** The CIDR blocks of the endpoints for the data migration. */
  dataMigrationCidrBlocks?: string[];
  /** Information about the data migration's most recent error or failure. */
  lastFailureMessage?: string;
  /** The reason the data migration last stopped. */
  stopReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataMigrationSchema: Schema<DataMigration> = s.object<DataMigration>(
  {
    dataMigrationName: s.optional(s.string()),
    dataMigrationArn: s.optional(s.string()),
    dataMigrationCreateTime: s.optional(s.dateTime()),
    dataMigrationStartTime: s.optional(s.dateTime()),
    dataMigrationEndTime: s.optional(s.dateTime()),
    serviceAccessRoleArn: s.optional(s.string()),
    migrationProjectArn: s.optional(s.string()),
    dataMigrationType: s.optional(s.lazy(() => dataMigrationTypeDataMigrationSchema)),
    dataMigrationSettings: s.optional(s.lazy(() => dataMigrationSettingsSchema)),
    sourceDataSettings: s.optional(s.array(s.lazy(() => sourceDataSettingSchema))),
    targetDataSettings: s.optional(s.array(s.lazy(() => targetDataSettingSchema))),
    dataMigrationStatistics: s.optional(s.lazy(() => dataMigrationStatisticsSchema)),
    dataMigrationStatus: s.optional(s.string()),
    publicIpAddresses: s.optional(s.array(s.string())),
    dataMigrationCidrBlocks: s.optional(s.array(s.string())),
    lastFailureMessage: s.optional(s.string()),
    stopReason: s.optional(s.string()),
    _keysMap: {
      dataMigrationName: "DataMigrationName",
      dataMigrationArn: "DataMigrationArn",
      dataMigrationCreateTime: "DataMigrationCreateTime",
      dataMigrationStartTime: "DataMigrationStartTime",
      dataMigrationEndTime: "DataMigrationEndTime",
      serviceAccessRoleArn: "ServiceAccessRoleArn",
      migrationProjectArn: "MigrationProjectArn",
      dataMigrationType: "DataMigrationType",
      dataMigrationSettings: "DataMigrationSettings",
      sourceDataSettings: "SourceDataSettings",
      targetDataSettings: "TargetDataSettings",
      dataMigrationStatistics: "DataMigrationStatistics",
      dataMigrationStatus: "DataMigrationStatus",
      publicIpAddresses: "PublicIpAddresses",
      dataMigrationCidrBlocks: "DataMigrationCidrBlocks",
      lastFailureMessage: "LastFailureMessage",
      stopReason: "StopReason",
    },
  },
  { additionalProperties: s.json() },
);
