import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { computeConfigSchema, type ComputeConfig } from "./compute-config.js";
import {
  replicationTypeAwsDatabaseMigrationServiceReplicationConfigApiSchema,
  type ReplicationTypeAwsDatabaseMigrationServiceReplicationConfigApi,
} from "./replication-type-aws-database-migration-service-replication-config-api.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateReplicationConfigMessage = {
  /**
   * A unique identifier that you want to use to create a ReplicationConfigArn that is returned as
   * part of the output from this action. You can then pass this output ReplicationConfigArn as the
   * value of the ReplicationConfigArn option for other actions to identify both DMS Serverless
   * replications and replication configurations that you want those actions to operate on. For some
   * actions, you can also use either this unique identifier or a corresponding ARN in action
   * filters to identify the specific replication and replication configuration to operate on.
   */
  replicationConfigIdentifier: string;
  /**
   * The Amazon Resource Name (ARN) of the source endpoint for this DMS Serverless replication
   * configuration.
   */
  sourceEndpointArn: string;
  /**
   * The Amazon Resource Name (ARN) of the target endpoint for this DMS serverless replication
   * configuration.
   */
  targetEndpointArn: string;
  computeConfig: ComputeConfig;
  /**
   * The type of DMS Serverless replication to provision using this replication configuration.
   * Possible values: "full-load" "cdc" "full-load-and-cdc"
   */
  replicationType: ReplicationTypeAwsDatabaseMigrationServiceReplicationConfigApi;
  /**
   * JSON table mappings for DMS Serverless replications that are provisioned using this replication
   * configuration. For more information, see Specifying table selection and transformations rules
   * using JSON.
   */
  tableMappings: string;
  /**
   * Optional JSON settings for DMS Serverless replications that are provisioned using this
   * replication configuration. For example, see Change processing tuning settings.
   */
  replicationSettings?: string;
  /**
   * Optional JSON settings for specifying supplemental data. For more information, see Specifying
   * supplemental data for task settings.
   */
  supplementalSettings?: string;
  /**
   * Optional unique value or name that you set for a given resource that can be used to construct
   * an Amazon Resource Name (ARN) for that resource. For more information, see Fine-grained access
   * control using resource names and tags.
   */
  resourceIdentifier?: string;
  /**
   * One or more optional tags associated with resources used by the DMS Serverless replication. For
   * more information, see Tagging resources in Database Migration Service.
   */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createReplicationConfigMessageSchema: Schema<CreateReplicationConfigMessage> =
  s.object<CreateReplicationConfigMessage>(
    {
      replicationConfigIdentifier: s.string(),
      sourceEndpointArn: s.string(),
      targetEndpointArn: s.string(),
      computeConfig: computeConfigSchema,
      replicationType: replicationTypeAwsDatabaseMigrationServiceReplicationConfigApiSchema,
      tableMappings: s.string(),
      replicationSettings: s.optional(s.string()),
      supplementalSettings: s.optional(s.string()),
      resourceIdentifier: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        replicationConfigIdentifier: "ReplicationConfigIdentifier",
        sourceEndpointArn: "SourceEndpointArn",
        targetEndpointArn: "TargetEndpointArn",
        computeConfig: "ComputeConfig",
        replicationType: "ReplicationType",
        tableMappings: "TableMappings",
        replicationSettings: "ReplicationSettings",
        supplementalSettings: "SupplementalSettings",
        resourceIdentifier: "ResourceIdentifier",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
