import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { replicationConfigSchema, type ReplicationConfig } from "./replication-config.js";

export type DescribeReplicationConfigsResponse = {
  /**
   * An optional pagination token provided by a previous request. If this parameter is specified,
   * the response includes only records beyond the marker, up to the value specified by MaxRecords.
   */
  marker?: string;
  /**
   * Returned configuration parameters that describe each provisioned DMS Serverless replication.
   */
  replicationConfigs?: ReplicationConfig[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeReplicationConfigsResponseSchema: Schema<DescribeReplicationConfigsResponse> =
  s.object<DescribeReplicationConfigsResponse>(
    {
      marker: s.optional(s.string()),
      replicationConfigs: s.optional(s.array(s.lazy(() => replicationConfigSchema))),
      _keysMap: {
        marker: "Marker",
        replicationConfigs: "ReplicationConfigs",
      },
    },
    { additionalProperties: s.json() },
  );
