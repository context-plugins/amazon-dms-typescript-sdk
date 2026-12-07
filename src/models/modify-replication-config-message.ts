import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { computeConfigSchema, type ComputeConfig } from "./compute-config.js";
import {
  replicationTypeModifyReplicationConfigMessageSchema,
  type ReplicationTypeModifyReplicationConfigMessage,
} from "./replication-type-modify-replication-config-message.js";

export type ModifyReplicationConfigMessage = {
  /** The Amazon Resource Name of the replication to modify. */
  replicationConfigArn: string;
  /** The new replication config to apply to the replication. */
  replicationConfigIdentifier?: string;
  /** The type of replication. */
  replicationType?: ReplicationTypeModifyReplicationConfigMessage;
  /** Table mappings specified in the replication. */
  tableMappings?: string;
  /** The settings for the replication. */
  replicationSettings?: string;
  /** Additional settings for the replication. */
  supplementalSettings?: string;
  computeConfig?: ComputeConfig;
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyReplicationConfigMessageSchema: Schema<ModifyReplicationConfigMessage> =
  s.object<ModifyReplicationConfigMessage>(
    {
      replicationConfigArn: s.string(),
      replicationConfigIdentifier: s.optional(s.string()),
      replicationType: s.optional(s.lazy(() => replicationTypeModifyReplicationConfigMessageSchema)),
      tableMappings: s.optional(s.string()),
      replicationSettings: s.optional(s.string()),
      supplementalSettings: s.optional(s.string()),
      computeConfig: s.optional(s.lazy(() => computeConfigSchema)),
      sourceEndpointArn: s.optional(s.string()),
      targetEndpointArn: s.optional(s.string()),
      _keysMap: {
        replicationConfigArn: "ReplicationConfigArn",
        replicationConfigIdentifier: "ReplicationConfigIdentifier",
        replicationType: "ReplicationType",
        tableMappings: "TableMappings",
        replicationSettings: "ReplicationSettings",
        supplementalSettings: "SupplementalSettings",
        computeConfig: "ComputeConfig",
        sourceEndpointArn: "SourceEndpointArn",
        targetEndpointArn: "TargetEndpointArn",
      },
    },
    { additionalProperties: s.json() },
  );
