import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  kerberosAuthenticationSettingsSchema,
  type KerberosAuthenticationSettings,
} from "./kerberos-authentication-settings.js";
import {
  replicationPendingModifiedValuesSchema,
  type ReplicationPendingModifiedValues,
} from "./replication-pending-modified-values.js";
import { replicationSubnetGroupSchema, type ReplicationSubnetGroup } from "./replication-subnet-group.js";
import {
  vpcSecurityGroupMembershipSchema,
  type VpcSecurityGroupMembership,
} from "./vpc-security-group-membership.js";

export type ReplicationInstance = {
  /**
   * The replication instance identifier is a required parameter. This parameter is stored as a
   * lowercase string. Constraints: Must contain 1-63 alphanumeric characters or hyphens. First
   * character must be a letter. Cannot end with a hyphen or contain two consecutive hyphens.
   * Example: myrepinstance
   */
  replicationInstanceIdentifier?: string;
  /**
   * The compute and memory capacity of the replication instance as defined for the specified
   * replication instance class. It is a required parameter, although a default value is
   * pre-selected in the DMS console. For more information on the settings and capacities for the
   * available replication instance classes, see Selecting the right DMS replication instance for
   * your migration.
   */
  replicationInstanceClass?: string;
  /**
   * The status of the replication instance. The possible return values include: "available"
   * "creating" "deleted" "deleting" "failed" "modifying" "upgrading" "rebooting"
   * "resetting-master-credentials" "storage-full" "incompatible-credentials" "incompatible-network"
   * "maintenance"
   */
  replicationInstanceStatus?: string;
  /** The amount of storage (in gigabytes) that is allocated for the replication instance. */
  allocatedStorage?: number;
  /** The time the replication instance was created. */
  instanceCreateTime?: Date;
  /** The VPC security group for the instance. */
  vpcSecurityGroups?: VpcSecurityGroupMembership[];
  /** The Availability Zone for the instance. */
  availabilityZone?: string;
  replicationSubnetGroup?: ReplicationSubnetGroup;
  /**
   * The maintenance window times for the replication instance. Any pending upgrades to the
   * replication instance are performed during this time.
   */
  preferredMaintenanceWindow?: string;
  pendingModifiedValues?: ReplicationPendingModifiedValues;
  /**
   * Specifies whether the replication instance is a Multi-AZ deployment. You can't set the
   * AvailabilityZone parameter if the Multi-AZ parameter is set to true.
   */
  multiAz?: boolean;
  /**
   * The engine version number of the replication instance. If an engine version number is not
   * specified when a replication instance is created, the default is the latest engine version
   * available. When modifying a major engine version of an instance, also set
   * AllowMajorVersionUpgrade to true.
   */
  engineVersion?: string;
  /**
   * Boolean value indicating if minor version upgrades will be automatically applied to the
   * instance.
   */
  autoMinorVersionUpgrade?: boolean;
  /**
   * An KMS key identifier that is used to encrypt the data on the replication instance. If you
   * don't specify a value for the KmsKeyId parameter, then DMS uses your default encryption key.
   * KMS creates the default encryption key for your Amazon Web Services account. Your Amazon Web
   * Services account has a different default encryption key for each Amazon Web Services Region.
   */
  kmsKeyId?: string;
  /** The Amazon Resource Name (ARN) of the replication instance. */
  replicationInstanceArn?: string;
  /** The public IP address of the replication instance. */
  replicationInstancePublicIpAddress?: string;
  /** The private IP address of the replication instance. */
  replicationInstancePrivateIpAddress?: string;
  /** One or more public IP addresses for the replication instance. */
  replicationInstancePublicIpAddresses?: string[];
  /** One or more private IP addresses for the replication instance. */
  replicationInstancePrivateIpAddresses?: string[];
  /** One or more IPv6 addresses for the replication instance. */
  replicationInstanceIpv6Addresses?: string[];
  /**
   * Specifies the accessibility options for the replication instance. A value of true represents an
   * instance with a public IP address. A value of false represents an instance with a private IP
   * address. The default value is true.
   */
  publiclyAccessible?: boolean;
  /** The Availability Zone of the standby replication instance in a Multi-AZ deployment. */
  secondaryAvailabilityZone?: string;
  /** The expiration date of the free replication instance that is part of the Free DMS program. */
  freeUntil?: Date;
  /**
   * The DNS name servers supported for the replication instance to access your on-premise source or
   * target database.
   */
  dnsNameServers?: string;
  /**
   * The type of IP address protocol used by a replication instance, such as IPv4 only or Dual-stack
   * that supports both IPv4 and IPv6 addressing. IPv6 only is not yet supported.
   */
  networkType?: string;
  kerberosAuthenticationSettings?: KerberosAuthenticationSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicationInstanceSchema: Schema<ReplicationInstance> = s.object<ReplicationInstance>(
  {
    replicationInstanceIdentifier: s.optional(s.string()),
    replicationInstanceClass: s.optional(s.string()),
    replicationInstanceStatus: s.optional(s.string()),
    allocatedStorage: s.optional(s.int()),
    instanceCreateTime: s.optional(s.dateTime()),
    vpcSecurityGroups: s.optional(s.array(s.lazy(() => vpcSecurityGroupMembershipSchema))),
    availabilityZone: s.optional(s.string()),
    replicationSubnetGroup: s.optional(s.lazy(() => replicationSubnetGroupSchema)),
    preferredMaintenanceWindow: s.optional(s.string()),
    pendingModifiedValues: s.optional(s.lazy(() => replicationPendingModifiedValuesSchema)),
    multiAz: s.optional(s.boolean()),
    engineVersion: s.optional(s.string()),
    autoMinorVersionUpgrade: s.optional(s.boolean()),
    kmsKeyId: s.optional(s.string()),
    replicationInstanceArn: s.optional(s.string()),
    replicationInstancePublicIpAddress: s.optional(s.string()),
    replicationInstancePrivateIpAddress: s.optional(s.string()),
    replicationInstancePublicIpAddresses: s.optional(s.array(s.string())),
    replicationInstancePrivateIpAddresses: s.optional(s.array(s.string())),
    replicationInstanceIpv6Addresses: s.optional(s.array(s.string())),
    publiclyAccessible: s.optional(s.boolean()),
    secondaryAvailabilityZone: s.optional(s.string()),
    freeUntil: s.optional(s.dateTime()),
    dnsNameServers: s.optional(s.string()),
    networkType: s.optional(s.string()),
    kerberosAuthenticationSettings: s.optional(s.lazy(() => kerberosAuthenticationSettingsSchema)),
    _keysMap: {
      replicationInstanceIdentifier: "ReplicationInstanceIdentifier",
      replicationInstanceClass: "ReplicationInstanceClass",
      replicationInstanceStatus: "ReplicationInstanceStatus",
      allocatedStorage: "AllocatedStorage",
      instanceCreateTime: "InstanceCreateTime",
      vpcSecurityGroups: "VpcSecurityGroups",
      availabilityZone: "AvailabilityZone",
      replicationSubnetGroup: "ReplicationSubnetGroup",
      preferredMaintenanceWindow: "PreferredMaintenanceWindow",
      pendingModifiedValues: "PendingModifiedValues",
      multiAz: "MultiAZ",
      engineVersion: "EngineVersion",
      autoMinorVersionUpgrade: "AutoMinorVersionUpgrade",
      kmsKeyId: "KmsKeyId",
      replicationInstanceArn: "ReplicationInstanceArn",
      replicationInstancePublicIpAddress: "ReplicationInstancePublicIpAddress",
      replicationInstancePrivateIpAddress: "ReplicationInstancePrivateIpAddress",
      replicationInstancePublicIpAddresses: "ReplicationInstancePublicIpAddresses",
      replicationInstancePrivateIpAddresses: "ReplicationInstancePrivateIpAddresses",
      replicationInstanceIpv6Addresses: "ReplicationInstanceIpv6Addresses",
      publiclyAccessible: "PubliclyAccessible",
      secondaryAvailabilityZone: "SecondaryAvailabilityZone",
      freeUntil: "FreeUntil",
      dnsNameServers: "DnsNameServers",
      networkType: "NetworkType",
      kerberosAuthenticationSettings: "KerberosAuthenticationSettings",
    },
  },
  { additionalProperties: s.json() },
);
