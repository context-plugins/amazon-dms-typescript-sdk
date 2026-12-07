import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RdsRequirements = {
  /** The required target Amazon RDS engine edition. */
  engineEdition?: string;
  /** The required number of virtual CPUs (vCPU) on the Amazon RDS DB instance. */
  instanceVcpu?: number;
  /** The required memory on the Amazon RDS DB instance. */
  instanceMemory?: number;
  /** The required Amazon RDS DB instance storage size. */
  storageSize?: number;
  /**
   * The required number of I/O operations completed each second (IOPS) on your Amazon RDS DB
   * instance.
   */
  storageIops?: number;
  /**
   * The required deployment option for the Amazon RDS DB instance. Valid values include "MULTI_AZ"
   * for Multi-AZ deployments and "SINGLE_AZ" for Single-AZ deployments.
   */
  deploymentOption?: string;
  /** The required target Amazon RDS engine version. */
  engineVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rdsRequirementsSchema: Schema<RdsRequirements> = s.object<RdsRequirements>(
  {
    engineEdition: s.optional(s.string()),
    instanceVcpu: s.optional(s.float64()),
    instanceMemory: s.optional(s.float64()),
    storageSize: s.optional(s.int()),
    storageIops: s.optional(s.int()),
    deploymentOption: s.optional(s.string()),
    engineVersion: s.optional(s.string()),
    _keysMap: {
      engineEdition: "EngineEdition",
      instanceVcpu: "InstanceVcpu",
      instanceMemory: "InstanceMemory",
      storageSize: "StorageSize",
      storageIops: "StorageIops",
      deploymentOption: "DeploymentOption",
      engineVersion: "EngineVersion",
    },
  },
  { additionalProperties: s.json() },
);
