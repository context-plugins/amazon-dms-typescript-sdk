import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartReplicationMessage = {
  /** The Amazon Resource Name of the replication for which to start replication. */
  replicationConfigArn: string;
  /**
   * The replication type. When the replication type is full-load or full-load-and-cdc, the only
   * valid value for the first run of the replication is start-replication. This option will start
   * the replication. You can also use ReloadTables to reload specific tables that failed during
   * replication instead of restarting the replication. The resume-processing option isn't
   * applicable for a full-load replication, because you can't resume partially loaded tables during
   * the full load phase. For a full-load-and-cdc replication, DMS migrates table data, and then
   * applies data changes that occur on the source. T
   */
  startReplicationType: string;
  /**
   * User-defined settings for the premigration assessment. The possible values are:
   * ResultLocationFolder: The folder within an Amazon S3 bucket where you want DMS to store the
   * results of this assessment run. ResultEncryptionMode: The supported values are SSE_KMS and
   * SSE_S3. If these values are not provided, then the files are not encrypted at rest. For more
   * information, see Creating Amazon Web Services KMS keys to encrypt Amazon S3 target objects.
   * ResultKmsKeyArn: The ARN of a customer KMS encryption key that you specify when you set
   * ResultEncryptionMode to SSE_KMS. IncludeOnly: A space-separated
   */
  premigrationAssessmentSettings?: string;
  /**
   * Indicates the start time for a change data capture (CDC) operation. Use either CdcStartTime or
   * CdcStartPosition to specify when you want a CDC operation to start. Specifying both values
   * results in an error.
   */
  cdcStartTime?: Date;
  /**
   * Indicates when you want a change data capture (CDC) operation to start. Use either
   * CdcStartPosition or CdcStartTime to specify when you want a CDC operation to start. Specifying
   * both values results in an error. The value can be in date, checkpoint, or LSN/SCN format.
   */
  cdcStartPosition?: string;
  /**
   * Indicates when you want a change data capture (CDC) operation to stop. The value can be either
   * server time or commit time.
   */
  cdcStopPosition?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startReplicationMessageSchema: Schema<StartReplicationMessage> =
  s.object<StartReplicationMessage>(
    {
      replicationConfigArn: s.string(),
      startReplicationType: s.string(),
      premigrationAssessmentSettings: s.optional(s.string()),
      cdcStartTime: s.optional(s.dateTime()),
      cdcStartPosition: s.optional(s.string()),
      cdcStopPosition: s.optional(s.string()),
      _keysMap: {
        replicationConfigArn: "ReplicationConfigArn",
        startReplicationType: "StartReplicationType",
        premigrationAssessmentSettings: "PremigrationAssessmentSettings",
        cdcStartTime: "CdcStartTime",
        cdcStartPosition: "CdcStartPosition",
        cdcStopPosition: "CdcStopPosition",
      },
    },
    { additionalProperties: s.json() },
  );
