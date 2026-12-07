import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { replicationSubnetGroupSchema, type ReplicationSubnetGroup } from "./replication-subnet-group.js";

export type DescribeReplicationSubnetGroupsResponse = {
  /**
   * An optional pagination token provided by a previous request. If this parameter is specified,
   * the response includes only records beyond the marker, up to the value specified by MaxRecords.
   */
  marker?: string;
  /** A description of the replication subnet groups. */
  replicationSubnetGroups?: ReplicationSubnetGroup[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeReplicationSubnetGroupsResponseSchema: Schema<DescribeReplicationSubnetGroupsResponse> =
  s.object<DescribeReplicationSubnetGroupsResponse>(
    {
      marker: s.optional(s.string()),
      replicationSubnetGroups: s.optional(s.array(s.lazy(() => replicationSubnetGroupSchema))),
      _keysMap: {
        marker: "Marker",
        replicationSubnetGroups: "ReplicationSubnetGroups",
      },
    },
    { additionalProperties: s.json() },
  );
