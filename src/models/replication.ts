import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  premigrationAssessmentStatusSchema,
  type PremigrationAssessmentStatus,
} from "./premigration-assessment-status.js";
import { provisionDataSchema, type ProvisionData } from "./provision-data.js";
import { replicationStatsSchema, type ReplicationStats } from "./replication-stats.js";
import { replicationTypeSchema, type ReplicationType } from "./replication-type.js";

export type Replication = {
  /** The identifier for the ReplicationConfig associated with the replication. */
  replicationConfigIdentifier?: string;
  /** The Amazon Resource Name for the ReplicationConfig associated with the replication. */
  replicationConfigArn?: string;
  /**
   * The Amazon Resource Name for an existing Endpoint the serverless replication uses for its data
   * source.
   */
  sourceEndpointArn?: string;
  /**
   * The Amazon Resource Name for an existing Endpoint the serverless replication uses for its data
   * target.
   */
  targetEndpointArn?: string;
  /** The type of the serverless replication. */
  replicationType?: ReplicationType;
  /** The current status of the serverless replication. */
  status?: string;
  provisionData?: ProvisionData;
  /** The status output of premigration assessment in describe-replications. */
  premigrationAssessmentStatuses?: PremigrationAssessmentStatus[];
  /**
   * The reason the replication task was stopped. This response parameter can return one of the
   * following values: "Stop Reason NORMAL" "Stop Reason RECOVERABLE_ERROR" "Stop Reason
   * FATAL_ERROR" "Stop Reason FULL_LOAD_ONLY_FINISHED" "Stop Reason STOPPED_AFTER_FULL_LOAD" – Full
   * load completed, with cached changes not applied "Stop Reason STOPPED_AFTER_CACHED_EVENTS" –
   * Full load completed, with cached changes applied "Stop Reason EXPRESS_LICENSE_LIMITS_REACHED"
   * "Stop Reason STOPPED_AFTER_DDL_APPLY" – User-defined stop task after DDL applied "Stop Reason
   * STOPPED_DUE_TO_LOW_MEMORY" "Stop Reason STOPPED_D
   */
  stopReason?: string;
  /** Error and other information about why a serverless replication failed. */
  failureMessages?: string[];
  replicationStats?: ReplicationStats;
  /** The type of replication to start. */
  startReplicationType?: string;
  /**
   * Indicates the start time for a change data capture (CDC) operation. Use either CdcStartTime or
   * CdcStartPosition to specify when you want a CDC operation to start. Specifying both values
   * results in an error.
   */
  cdcStartTime?: Date;
  /**
   * Indicates the start time for a change data capture (CDC) operation. Use either CdcStartTime or
   * CdcStartPosition to specify when you want a CDC operation to start. Specifying both values
   * results in an error.
   */
  cdcStartPosition?: string;
  /**
   * Indicates when you want a change data capture (CDC) operation to stop. The value can be either
   * server time or commit time.
   */
  cdcStopPosition?: string;
  /**
   * Indicates the last checkpoint that occurred during a change data capture (CDC) operation. You
   * can provide this value to the CdcStartPosition parameter to start a CDC operation that begins
   * at that checkpoint.
   */
  recoveryCheckpoint?: string;
  /** The time the serverless replication was created. */
  replicationCreateTime?: Date;
  /** The time the serverless replication was updated. */
  replicationUpdateTime?: Date;
  /** The timestamp when replication was last stopped. */
  replicationLastStopTime?: Date;
  /** The timestamp when DMS will deprovision the replication. */
  replicationDeprovisionTime?: Date;
  /**
   * Indicates whether the serverless replication is read-only. When set to true, this replication
   * is managed by DMS as part of a zero-ETL integration and cannot be modified or deleted directly.
   * You can only modify or delete read-only replications through their associated zero-ETL
   * integration.
   */
  isReadOnly?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicationSchema: Schema<Replication> = s.object<Replication>(
  {
    replicationConfigIdentifier: s.optional(s.string()),
    replicationConfigArn: s.optional(s.string()),
    sourceEndpointArn: s.optional(s.string()),
    targetEndpointArn: s.optional(s.string()),
    replicationType: s.optional(s.lazy(() => replicationTypeSchema)),
    status: s.optional(s.string()),
    provisionData: s.optional(s.lazy(() => provisionDataSchema)),
    premigrationAssessmentStatuses: s.optional(s.array(s.lazy(() => premigrationAssessmentStatusSchema))),
    stopReason: s.optional(s.string()),
    failureMessages: s.optional(s.array(s.string())),
    replicationStats: s.optional(s.lazy(() => replicationStatsSchema)),
    startReplicationType: s.optional(s.string()),
    cdcStartTime: s.optional(s.dateTime()),
    cdcStartPosition: s.optional(s.string()),
    cdcStopPosition: s.optional(s.string()),
    recoveryCheckpoint: s.optional(s.string()),
    replicationCreateTime: s.optional(s.dateTime()),
    replicationUpdateTime: s.optional(s.dateTime()),
    replicationLastStopTime: s.optional(s.dateTime()),
    replicationDeprovisionTime: s.optional(s.dateTime()),
    isReadOnly: s.optional(s.boolean()),
    _keysMap: {
      replicationConfigIdentifier: "ReplicationConfigIdentifier",
      replicationConfigArn: "ReplicationConfigArn",
      sourceEndpointArn: "SourceEndpointArn",
      targetEndpointArn: "TargetEndpointArn",
      replicationType: "ReplicationType",
      status: "Status",
      provisionData: "ProvisionData",
      premigrationAssessmentStatuses: "PremigrationAssessmentStatuses",
      stopReason: "StopReason",
      failureMessages: "FailureMessages",
      replicationStats: "ReplicationStats",
      startReplicationType: "StartReplicationType",
      cdcStartTime: "CdcStartTime",
      cdcStartPosition: "CdcStartPosition",
      cdcStopPosition: "CdcStopPosition",
      recoveryCheckpoint: "RecoveryCheckpoint",
      replicationCreateTime: "ReplicationCreateTime",
      replicationUpdateTime: "ReplicationUpdateTime",
      replicationLastStopTime: "ReplicationLastStopTime",
      replicationDeprovisionTime: "ReplicationDeprovisionTime",
      isReadOnly: "IsReadOnly",
    },
  },
  { additionalProperties: s.json() },
);
