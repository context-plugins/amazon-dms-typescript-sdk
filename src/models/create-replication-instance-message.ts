import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  kerberosAuthenticationSettingsSchema,
  type KerberosAuthenticationSettings,
} from "./kerberos-authentication-settings.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateReplicationInstanceMessage = {
  /**
   * The replication instance identifier. This parameter is stored as a lowercase string.
   * Constraints: Must contain 1-63 alphanumeric characters or hyphens. First character must be a
   * letter. Can't end with a hyphen or contain two consecutive hyphens. Example: myrepinstance
   */
  replicationInstanceIdentifier: string;
  /**
   * The amount of storage (in gigabytes) to be initially allocated for the replication instance.
   */
  allocatedStorage?: number;
  /**
   * The compute and memory capacity of the replication instance as defined for the specified
   * replication instance class. For example to specify the instance class dms.c4.large, set this
   * parameter to "dms.c4.large". For more information on the settings and capacities for the
   * available replication instance classes, see Choosing the right DMS replication instance; and,
   * Selecting the best size for a replication instance.
   */
  replicationInstanceClass: string;
  /**
   * Specifies the VPC security group to be used with the replication instance. The VPC security
   * group must work with the VPC containing the replication instance.
   */
  vpcSecurityGroupIds?: string[];
  /**
   * The Availability Zone where the replication instance will be created. The default value is a
   * random, system-chosen Availability Zone in the endpoint's Amazon Web Services Region, for
   * example: us-east-1d.
   */
  availabilityZone?: string;
  /** A subnet group to associate with the replication instance. */
  replicationSubnetGroupIdentifier?: string;
  /**
   * The weekly time range during which system maintenance can occur, in Universal Coordinated Time
   * (UTC). Format: ddd:hh24:mi-ddd:hh24:mi Default: A 30-minute window selected at random from an
   * 8-hour block of time per Amazon Web Services Region, occurring on a random day of the week.
   * Valid Days: Mon, Tue, Wed, Thu, Fri, Sat, Sun Constraints: Minimum 30-minute window.
   */
  preferredMaintenanceWindow?: string;
  /**
   * Specifies whether the replication instance is a Multi-AZ deployment. You can't set the
   * AvailabilityZone parameter if the Multi-AZ parameter is set to true.
   */
  multiAz?: boolean;
  /**
   * The engine version number of the replication instance. If an engine version number is not
   * specified when a replication instance is created, the default is the latest engine version
   * available.
   */
  engineVersion?: string;
  /**
   * A value that indicates whether minor engine upgrades are applied automatically to the
   * replication instance during the maintenance window. This parameter defaults to true. Default:
   * true
   */
  autoMinorVersionUpgrade?: boolean;
  /** One or more tags to be assigned to the replication instance. */
  tags?: Tag[];
  /**
   * An KMS key identifier that is used to encrypt the data on the replication instance. If you
   * don't specify a value for the KmsKeyId parameter, then DMS uses your default encryption key.
   * KMS creates the default encryption key for your Amazon Web Services account. Your Amazon Web
   * Services account has a different default encryption key for each Amazon Web Services Region.
   */
  kmsKeyId?: string;
  /**
   * Specifies the accessibility options for the replication instance. A value of true represents an
   * instance with a public IP address. A value of false represents an instance with a private IP
   * address. The default value is true.
   */
  publiclyAccessible?: boolean;
  /**
   * A list of custom DNS name servers supported for the replication instance to access your
   * on-premise source or target database. This list overrides the default name servers supported by
   * the replication instance. You can specify a comma-separated list of internet addresses for up
   * to four on-premise DNS name servers. For example: "1.1.1.1,2.2.2.2,3.3.3.3,4.4.4.4"
   */
  dnsNameServers?: string;
  /**
   * A friendly name for the resource identifier at the end of the EndpointArn response parameter
   * that is returned in the created Endpoint object. The value for this parameter can have up to 31
   * characters. It can contain only ASCII letters, digits, and hyphen ('-'). Also, it can't end
   * with a hyphen or contain two consecutive hyphens, and can only begin with a letter, such as
   * Example-App-ARN1. For example, this value might result in the EndpointArn value
   * arn:aws:dms:eu-west-1:012345678901:rep:Example-App-ARN1. If you don't specify a
   * ResourceIdentifier value, DMS generates a default identifier value
   */
  resourceIdentifier?: string;
  /**
   * The type of IP address protocol used by a replication instance, such as IPv4 only or Dual-stack
   * that supports both IPv4 and IPv6 addressing. IPv6 only is not yet supported.
   */
  networkType?: string;
  kerberosAuthenticationSettings?: KerberosAuthenticationSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createReplicationInstanceMessageSchema: Schema<CreateReplicationInstanceMessage> =
  s.object<CreateReplicationInstanceMessage>(
    {
      replicationInstanceIdentifier: s.string(),
      allocatedStorage: s.optional(s.int()),
      replicationInstanceClass: s.string(),
      vpcSecurityGroupIds: s.optional(s.array(s.string())),
      availabilityZone: s.optional(s.string()),
      replicationSubnetGroupIdentifier: s.optional(s.string()),
      preferredMaintenanceWindow: s.optional(s.string()),
      multiAz: s.optional(s.boolean()),
      engineVersion: s.optional(s.string()),
      autoMinorVersionUpgrade: s.optional(s.boolean()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      kmsKeyId: s.optional(s.string()),
      publiclyAccessible: s.optional(s.boolean()),
      dnsNameServers: s.optional(s.string()),
      resourceIdentifier: s.optional(s.string()),
      networkType: s.optional(s.string()),
      kerberosAuthenticationSettings: s.optional(s.lazy(() => kerberosAuthenticationSettingsSchema)),
      _keysMap: {
        replicationInstanceIdentifier: "ReplicationInstanceIdentifier",
        allocatedStorage: "AllocatedStorage",
        replicationInstanceClass: "ReplicationInstanceClass",
        vpcSecurityGroupIds: "VpcSecurityGroupIds",
        availabilityZone: "AvailabilityZone",
        replicationSubnetGroupIdentifier: "ReplicationSubnetGroupIdentifier",
        preferredMaintenanceWindow: "PreferredMaintenanceWindow",
        multiAz: "MultiAZ",
        engineVersion: "EngineVersion",
        autoMinorVersionUpgrade: "AutoMinorVersionUpgrade",
        tags: "Tags",
        kmsKeyId: "KmsKeyId",
        publiclyAccessible: "PubliclyAccessible",
        dnsNameServers: "DnsNameServers",
        resourceIdentifier: "ResourceIdentifier",
        networkType: "NetworkType",
        kerberosAuthenticationSettings: "KerberosAuthenticationSettings",
      },
    },
    { additionalProperties: s.json() },
  );
