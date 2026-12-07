import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { subnetSchema, type Subnet } from "./subnet.js";

export type ReplicationSubnetGroup = {
  /** The identifier of the replication instance subnet group. */
  replicationSubnetGroupIdentifier?: string;
  /** A description for the replication subnet group. */
  replicationSubnetGroupDescription?: string;
  /** The ID of the VPC. */
  vpcId?: string;
  /** The status of the subnet group. */
  subnetGroupStatus?: string;
  /** The subnets that are in the subnet group. */
  subnets?: Subnet[];
  /**
   * The IP addressing protocol supported by the subnet group. This is used by a replication
   * instance with values such as IPv4 only or Dual-stack that supports both IPv4 and IPv6
   * addressing. IPv6 only is not yet supported.
   */
  supportedNetworkTypes?: string[];
  /**
   * Indicates whether the replication subnet group is read-only. When set to true, this subnet
   * group is managed by DMS as part of a zero-ETL integration and cannot be modified or deleted
   * directly. You can only modify or delete read-only subnet groups through their associated
   * zero-ETL integration.
   */
  isReadOnly?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicationSubnetGroupSchema: Schema<ReplicationSubnetGroup> = s.object<ReplicationSubnetGroup>(
  {
    replicationSubnetGroupIdentifier: s.optional(s.string()),
    replicationSubnetGroupDescription: s.optional(s.string()),
    vpcId: s.optional(s.string()),
    subnetGroupStatus: s.optional(s.string()),
    subnets: s.optional(s.array(s.lazy(() => subnetSchema))),
    supportedNetworkTypes: s.optional(s.array(s.string())),
    isReadOnly: s.optional(s.boolean()),
    _keysMap: {
      replicationSubnetGroupIdentifier: "ReplicationSubnetGroupIdentifier",
      replicationSubnetGroupDescription: "ReplicationSubnetGroupDescription",
      vpcId: "VpcId",
      subnetGroupStatus: "SubnetGroupStatus",
      subnets: "Subnets",
      supportedNetworkTypes: "SupportedNetworkTypes",
      isReadOnly: "IsReadOnly",
    },
  },
  { additionalProperties: s.json() },
);
