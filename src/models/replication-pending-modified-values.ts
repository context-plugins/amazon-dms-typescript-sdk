import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReplicationPendingModifiedValues = {
  /**
   * The compute and memory capacity of the replication instance as defined for the specified
   * replication instance class. For more information on the settings and capacities for the
   * available replication instance classes, see Selecting the right DMS replication instance for
   * your migration.
   */
  replicationInstanceClass?: string;
  /** The amount of storage (in gigabytes) that is allocated for the replication instance. */
  allocatedStorage?: number;
  /**
   * Specifies whether the replication instance is a Multi-AZ deployment. You can't set the
   * AvailabilityZone parameter if the Multi-AZ parameter is set to true.
   */
  multiAz?: boolean;
  /** The engine version number of the replication instance. */
  engineVersion?: string;
  /**
   * The type of IP address protocol used by a replication instance, such as IPv4 only or Dual-stack
   * that supports both IPv4 and IPv6 addressing. IPv6 only is not yet supported.
   */
  networkType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicationPendingModifiedValuesSchema: Schema<ReplicationPendingModifiedValues> =
  s.object<ReplicationPendingModifiedValues>(
    {
      replicationInstanceClass: s.optional(s.string()),
      allocatedStorage: s.optional(s.int()),
      multiAz: s.optional(s.boolean()),
      engineVersion: s.optional(s.string()),
      networkType: s.optional(s.string()),
      _keysMap: {
        replicationInstanceClass: "ReplicationInstanceClass",
        allocatedStorage: "AllocatedStorage",
        multiAz: "MultiAZ",
        engineVersion: "EngineVersion",
        networkType: "NetworkType",
      },
    },
    { additionalProperties: s.json() },
  );
