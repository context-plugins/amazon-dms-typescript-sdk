import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  kerberosAuthenticationSettingsSchema,
  type KerberosAuthenticationSettings,
} from "./kerberos-authentication-settings.js";

export type ModifyReplicationInstanceMessage = {
  /** The Amazon Resource Name (ARN) of the replication instance. */
  replicationInstanceArn: string;
  /** The amount of storage (in gigabytes) to be allocated for the replication instance. */
  allocatedStorage?: number;
  /**
   * Indicates whether the changes should be applied immediately or during the next maintenance
   * window.
   */
  applyImmediately?: boolean;
  /**
   * The compute and memory capacity of the replication instance as defined for the specified
   * replication instance class. For example to specify the instance class dms.c4.large, set this
   * parameter to "dms.c4.large". For more information on the settings and capacities for the
   * available replication instance classes, see Selecting the right DMS replication instance for
   * your migration.
   */
  replicationInstanceClass?: string;
  /**
   * Specifies the VPC security group to be used with the replication instance. The VPC security
   * group must work with the VPC containing the replication instance.
   */
  vpcSecurityGroupIds?: string[];
  /**
   * The weekly time range (in UTC) during which system maintenance can occur, which might result in
   * an outage. Changing this parameter does not result in an outage, except in the following
   * situation, and the change is asynchronously applied as soon as possible. If moving this window
   * to the current time, there must be at least 30 minutes between the current time and end of the
   * window to ensure pending changes are applied. Default: Uses existing setting Format:
   * ddd:hh24:mi-ddd:hh24:mi Valid Days: Mon | Tue | Wed | Thu | Fri | Sat | Sun Constraints: Must
   * be at least 30 minutes
   */
  preferredMaintenanceWindow?: string;
  /**
   * Specifies whether the replication instance is a Multi-AZ deployment. You can't set the
   * AvailabilityZone parameter if the Multi-AZ parameter is set to true.
   */
  multiAz?: boolean;
  /**
   * The engine version number of the replication instance. When modifying a major engine version of
   * an instance, also set AllowMajorVersionUpgrade to true.
   */
  engineVersion?: string;
  /**
   * Indicates that major version upgrades are allowed. Changing this parameter does not result in
   * an outage, and the change is asynchronously applied as soon as possible. This parameter must be
   * set to true when specifying a value for the EngineVersion parameter that is a different major
   * version than the replication instance's current version.
   */
  allowMajorVersionUpgrade?: boolean;
  /**
   * A value that indicates that minor version upgrades are applied automatically to the replication
   * instance during the maintenance window. Changing this parameter doesn't result in an outage,
   * except in the case described following. The change is asynchronously applied as soon as
   * possible. An outage does result if these factors apply: This parameter is set to true during
   * the maintenance window. A newer minor version is available. DMS has enabled automatic patching
   * for the given engine version.
   */
  autoMinorVersionUpgrade?: boolean;
  /** The replication instance identifier. This parameter is stored as a lowercase string. */
  replicationInstanceIdentifier?: string;
  /**
   * The type of IP address protocol used by a replication instance, such as IPv4 only or Dual-stack
   * that supports both IPv4 and IPv6 addressing. IPv6 only is not yet supported.
   */
  networkType?: string;
  kerberosAuthenticationSettings?: KerberosAuthenticationSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyReplicationInstanceMessageSchema: Schema<ModifyReplicationInstanceMessage> =
  s.object<ModifyReplicationInstanceMessage>(
    {
      replicationInstanceArn: s.string(),
      allocatedStorage: s.optional(s.int()),
      applyImmediately: s.optional(s.boolean()),
      replicationInstanceClass: s.optional(s.string()),
      vpcSecurityGroupIds: s.optional(s.array(s.string())),
      preferredMaintenanceWindow: s.optional(s.string()),
      multiAz: s.optional(s.boolean()),
      engineVersion: s.optional(s.string()),
      allowMajorVersionUpgrade: s.optional(s.boolean()),
      autoMinorVersionUpgrade: s.optional(s.boolean()),
      replicationInstanceIdentifier: s.optional(s.string()),
      networkType: s.optional(s.string()),
      kerberosAuthenticationSettings: s.optional(s.lazy(() => kerberosAuthenticationSettingsSchema)),
      _keysMap: {
        replicationInstanceArn: "ReplicationInstanceArn",
        allocatedStorage: "AllocatedStorage",
        applyImmediately: "ApplyImmediately",
        replicationInstanceClass: "ReplicationInstanceClass",
        vpcSecurityGroupIds: "VpcSecurityGroupIds",
        preferredMaintenanceWindow: "PreferredMaintenanceWindow",
        multiAz: "MultiAZ",
        engineVersion: "EngineVersion",
        allowMajorVersionUpgrade: "AllowMajorVersionUpgrade",
        autoMinorVersionUpgrade: "AutoMinorVersionUpgrade",
        replicationInstanceIdentifier: "ReplicationInstanceIdentifier",
        networkType: "NetworkType",
        kerberosAuthenticationSettings: "KerberosAuthenticationSettings",
      },
    },
    { additionalProperties: s.json() },
  );
