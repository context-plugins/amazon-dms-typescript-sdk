import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { replicationInstanceSchema, type ReplicationInstance } from "./replication-instance.js";

export type DescribeReplicationInstancesResponse = {
  /**
   * An optional pagination token provided by a previous request. If this parameter is specified,
   * the response includes only records beyond the marker, up to the value specified by MaxRecords.
   */
  marker?: string;
  /** The replication instances described. */
  replicationInstances?: ReplicationInstance[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeReplicationInstancesResponseSchema: Schema<DescribeReplicationInstancesResponse> =
  s.object<DescribeReplicationInstancesResponse>(
    {
      marker: s.optional(s.string()),
      replicationInstances: s.optional(s.array(s.lazy(() => replicationInstanceSchema))),
      _keysMap: {
        marker: "Marker",
        replicationInstances: "ReplicationInstances",
      },
    },
    { additionalProperties: s.json() },
  );
