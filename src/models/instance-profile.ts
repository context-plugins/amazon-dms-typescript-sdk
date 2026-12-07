import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InstanceProfile = {
  /** The Amazon Resource Name (ARN) string that uniquely identifies the instance profile. */
  instanceProfileArn?: string;
  /** The Availability Zone where the instance profile runs. */
  availabilityZone?: string;
  /**
   * The Amazon Resource Name (ARN) of the KMS key that is used to encrypt the connection parameters
   * for the instance profile. If you don't specify a value for the KmsKeyArn parameter, then DMS
   * uses an Amazon Web Services owned encryption key to encrypt your resources.
   */
  kmsKeyArn?: string;
  /**
   * Specifies the accessibility options for the instance profile. A value of true represents an
   * instance profile with a public IP address. A value of false represents an instance profile with
   * a private IP address. The default value is true.
   */
  publiclyAccessible?: boolean;
  /**
   * Specifies the network type for the instance profile. A value of IPV4 represents an instance
   * profile with IPv4 network type and only supports IPv4 addressing. A value of IPV6 represents an
   * instance profile with IPv6 network type and only supports IPv6 addressing. A value of DUAL
   * represents an instance profile with dual network type that supports IPv4 and IPv6 addressing.
   */
  networkType?: string;
  /** The user-friendly name for the instance profile. */
  instanceProfileName?: string;
  /**
   * A description of the instance profile. Descriptions can have up to 31 characters. A description
   * can contain only ASCII letters, digits, and hyphens ('-'). Also, it can't end with a hyphen or
   * contain two consecutive hyphens, and can only begin with a letter.
   */
  description?: string;
  /** The time the instance profile was created. */
  instanceProfileCreationTime?: Date;
  /** The identifier of the subnet group that is associated with the instance profile. */
  subnetGroupIdentifier?: string;
  /**
   * The VPC security groups that are used with the instance profile. The VPC security group must
   * work with the VPC containing the instance profile.
   */
  vpcSecurityGroups?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const instanceProfileSchema: Schema<InstanceProfile> = s.object<InstanceProfile>(
  {
    instanceProfileArn: s.optional(s.string()),
    availabilityZone: s.optional(s.string()),
    kmsKeyArn: s.optional(s.string()),
    publiclyAccessible: s.optional(s.boolean()),
    networkType: s.optional(s.string()),
    instanceProfileName: s.optional(s.string()),
    description: s.optional(s.string()),
    instanceProfileCreationTime: s.optional(s.dateTime()),
    subnetGroupIdentifier: s.optional(s.string()),
    vpcSecurityGroups: s.optional(s.array(s.string())),
    _keysMap: {
      instanceProfileArn: "InstanceProfileArn",
      availabilityZone: "AvailabilityZone",
      kmsKeyArn: "KmsKeyArn",
      publiclyAccessible: "PubliclyAccessible",
      networkType: "NetworkType",
      instanceProfileName: "InstanceProfileName",
      description: "Description",
      instanceProfileCreationTime: "InstanceProfileCreationTime",
      subnetGroupIdentifier: "SubnetGroupIdentifier",
      vpcSecurityGroups: "VpcSecurityGroups",
    },
  },
  { additionalProperties: s.json() },
);
