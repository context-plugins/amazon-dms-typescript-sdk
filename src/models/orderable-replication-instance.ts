import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { releaseStatusSchema, type ReleaseStatus } from "./release-status.js";

export type OrderableReplicationInstance = {
  /** The version of the replication engine. */
  engineVersion?: string;
  /**
   * The compute and memory capacity of the replication instance as defined for the specified
   * replication instance class. For example to specify the instance class dms.c4.large, set this
   * parameter to "dms.c4.large". For more information on the settings and capacities for the
   * available replication instance classes, see Selecting the right DMS replication instance for
   * your migration.
   */
  replicationInstanceClass?: string;
  /** The type of storage used by the replication instance. */
  storageType?: string;
  /**
   * The minimum amount of storage (in gigabytes) that can be allocated for the replication
   * instance.
   */
  minAllocatedStorage?: number;
  /**
   * The minimum amount of storage (in gigabytes) that can be allocated for the replication
   * instance.
   */
  maxAllocatedStorage?: number;
  /**
   * The default amount of storage (in gigabytes) that is allocated for the replication instance.
   */
  defaultAllocatedStorage?: number;
  /** The amount of storage (in gigabytes) that is allocated for the replication instance. */
  includedAllocatedStorage?: number;
  /** List of Availability Zones for this replication instance. */
  availabilityZones?: string[];
  /**
   * The value returned when the specified EngineVersion of the replication instance is in Beta or
   * test mode. This indicates some features might not work as expected. DMS supports the
   * ReleaseStatus parameter in versions 3.1.4 and later.
   */
  releaseStatus?: ReleaseStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const orderableReplicationInstanceSchema: Schema<OrderableReplicationInstance> =
  s.object<OrderableReplicationInstance>(
    {
      engineVersion: s.optional(s.string()),
      replicationInstanceClass: s.optional(s.string()),
      storageType: s.optional(s.string()),
      minAllocatedStorage: s.optional(s.int()),
      maxAllocatedStorage: s.optional(s.int()),
      defaultAllocatedStorage: s.optional(s.int()),
      includedAllocatedStorage: s.optional(s.int()),
      availabilityZones: s.optional(s.array(s.string())),
      releaseStatus: s.optional(s.lazy(() => releaseStatusSchema)),
      _keysMap: {
        engineVersion: "EngineVersion",
        replicationInstanceClass: "ReplicationInstanceClass",
        storageType: "StorageType",
        minAllocatedStorage: "MinAllocatedStorage",
        maxAllocatedStorage: "MaxAllocatedStorage",
        defaultAllocatedStorage: "DefaultAllocatedStorage",
        includedAllocatedStorage: "IncludedAllocatedStorage",
        availabilityZones: "AvailabilityZones",
        releaseStatus: "ReleaseStatus",
      },
    },
    { additionalProperties: s.json() },
  );
