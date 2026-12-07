import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RdsConfiguration = {
  /** Describes the recommended target Amazon RDS engine edition. */
  engineEdition?: string;
  /** Describes the recommended target Amazon RDS instance type. */
  instanceType?: string;
  /**
   * Describes the number of virtual CPUs (vCPU) on the recommended Amazon RDS DB instance that
   * meets your requirements.
   */
  instanceVcpu?: number;
  /**
   * Describes the memory on the recommended Amazon RDS DB instance that meets your requirements.
   */
  instanceMemory?: number;
  /**
   * Describes the storage type of the recommended Amazon RDS DB instance that meets your
   * requirements. Amazon RDS provides three storage types: General Purpose SSD (also known as gp2
   * and gp3), Provisioned IOPS SSD (also known as io1), and magnetic (also known as standard).
   */
  storageType?: string;
  /**
   * Describes the storage size of the recommended Amazon RDS DB instance that meets your
   * requirements.
   */
  storageSize?: number;
  /**
   * Describes the number of I/O operations completed each second (IOPS) on the recommended Amazon
   * RDS DB instance that meets your requirements.
   */
  storageIops?: number;
  /**
   * Describes the deployment option for the recommended Amazon RDS DB instance. The deployment
   * options include Multi-AZ and Single-AZ deployments. Valid values include "MULTI_AZ" and
   * "SINGLE_AZ".
   */
  deploymentOption?: string;
  /** Describes the recommended target Amazon RDS engine version. */
  engineVersion?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rdsConfigurationSchema: Schema<RdsConfiguration> = s.object<RdsConfiguration>(
  {
    engineEdition: s.optional(s.string()),
    instanceType: s.optional(s.string()),
    instanceVcpu: s.optional(s.float64()),
    instanceMemory: s.optional(s.float64()),
    storageType: s.optional(s.string()),
    storageSize: s.optional(s.int()),
    storageIops: s.optional(s.int()),
    deploymentOption: s.optional(s.string()),
    engineVersion: s.optional(s.string()),
    _keysMap: {
      engineEdition: "EngineEdition",
      instanceType: "InstanceType",
      instanceVcpu: "InstanceVcpu",
      instanceMemory: "InstanceMemory",
      storageType: "StorageType",
      storageSize: "StorageSize",
      storageIops: "StorageIops",
      deploymentOption: "DeploymentOption",
      engineVersion: "EngineVersion",
    },
  },
  { additionalProperties: s.json() },
);
