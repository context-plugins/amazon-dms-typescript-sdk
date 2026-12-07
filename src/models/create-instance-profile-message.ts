import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateInstanceProfileMessage = {
  /**
   * The Availability Zone where the instance profile will be created. The default value is a
   * random, system-chosen Availability Zone in the Amazon Web Services Region where your data
   * provider is created, for examplem us-east-1d.
   */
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
  /** One or more tags to be assigned to the instance profile. */
  tags?: Tag[];
  /**
   * Specifies the network type for the instance profile. A value of IPV4 represents an instance
   * profile with IPv4 network type and only supports IPv4 addressing. A value of IPV6 represents an
   * instance profile with IPv6 network type and only supports IPv6 addressing. A value of DUAL
   * represents an instance profile with dual network type that supports IPv4 and IPv6 addressing.
   */
  networkType?: string;
  /** A user-friendly name for the instance profile. */
  instanceProfileName?: string;
  /** A user-friendly description of the instance profile. */
  description?: string;
  /** A subnet group to associate with the instance profile. */
  subnetGroupIdentifier?: string;
  /**
   * Specifies the VPC security group names to be used with the instance profile. The VPC security
   * group must work with the VPC containing the instance profile.
   */
  vpcSecurityGroups?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createInstanceProfileMessageSchema: Schema<CreateInstanceProfileMessage> =
  s.object<CreateInstanceProfileMessage>(
    {
      availabilityZone: s.optional(s.string()),
      kmsKeyArn: s.optional(s.string()),
      publiclyAccessible: s.optional(s.boolean()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      networkType: s.optional(s.string()),
      instanceProfileName: s.optional(s.string()),
      description: s.optional(s.string()),
      subnetGroupIdentifier: s.optional(s.string()),
      vpcSecurityGroups: s.optional(s.array(s.string())),
      _keysMap: {
        availabilityZone: "AvailabilityZone",
        kmsKeyArn: "KmsKeyArn",
        publiclyAccessible: "PubliclyAccessible",
        tags: "Tags",
        networkType: "NetworkType",
        instanceProfileName: "InstanceProfileName",
        description: "Description",
        subnetGroupIdentifier: "SubnetGroupIdentifier",
        vpcSecurityGroups: "VpcSecurityGroups",
      },
    },
    { additionalProperties: s.json() },
  );
