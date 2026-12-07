import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { computeConfigSchema, type ComputeConfig } from "./compute-config.js";
import {
  replicationTypeReplicationConfigSchema,
  type ReplicationTypeReplicationConfig,
} from "./replication-type-replication-config.js";

export type ReplicationConfig = {
  /** The identifier for the ReplicationConfig associated with the replication. */
  replicationConfigIdentifier?: string;
  /** The Amazon Resource Name (ARN) of this DMS Serverless replication configuration. */
  replicationConfigArn?: string;
  /**
   * The Amazon Resource Name (ARN) of the source endpoint for this DMS serverless replication
   * configuration.
   */
  sourceEndpointArn?: string;
  /**
   * The Amazon Resource Name (ARN) of the target endpoint for this DMS serverless replication
   * configuration.
   */
  targetEndpointArn?: string;
  /** The type of the replication. */
  replicationType?: ReplicationTypeReplicationConfig;
  computeConfig?: ComputeConfig;
  /** Configuration parameters for an DMS serverless replication. */
  replicationSettings?: string;
  /** Additional parameters for an DMS serverless replication. */
  supplementalSettings?: string;
  /** Table mappings specified in the replication. */
  tableMappings?: string;
  /** The time the serverless replication config was created. */
  replicationConfigCreateTime?: Date;
  /** The time the serverless replication config was updated. */
  replicationConfigUpdateTime?: Date;
  /**
   * Indicates whether the replication configuration is read-only. When set to true, this
   * replication configuration is managed by DMS as part of a zero-ETL integration and cannot be
   * modified or deleted directly. You can only modify or delete read-only replication
   * configurations through their associated zero-ETL integration.
   */
  isReadOnly?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicationConfigSchema: Schema<ReplicationConfig> = s.object<ReplicationConfig>(
  {
    replicationConfigIdentifier: s.optional(s.string()),
    replicationConfigArn: s.optional(s.string()),
    sourceEndpointArn: s.optional(s.string()),
    targetEndpointArn: s.optional(s.string()),
    replicationType: s.optional(s.lazy(() => replicationTypeReplicationConfigSchema)),
    computeConfig: s.optional(s.lazy(() => computeConfigSchema)),
    replicationSettings: s.optional(s.string()),
    supplementalSettings: s.optional(s.string()),
    tableMappings: s.optional(s.string()),
    replicationConfigCreateTime: s.optional(s.dateTime()),
    replicationConfigUpdateTime: s.optional(s.dateTime()),
    isReadOnly: s.optional(s.boolean()),
    _keysMap: {
      replicationConfigIdentifier: "ReplicationConfigIdentifier",
      replicationConfigArn: "ReplicationConfigArn",
      sourceEndpointArn: "SourceEndpointArn",
      targetEndpointArn: "TargetEndpointArn",
      replicationType: "ReplicationType",
      computeConfig: "ComputeConfig",
      replicationSettings: "ReplicationSettings",
      supplementalSettings: "SupplementalSettings",
      tableMappings: "TableMappings",
      replicationConfigCreateTime: "ReplicationConfigCreateTime",
      replicationConfigUpdateTime: "ReplicationConfigUpdateTime",
      isReadOnly: "IsReadOnly",
    },
  },
  { additionalProperties: s.json() },
);
