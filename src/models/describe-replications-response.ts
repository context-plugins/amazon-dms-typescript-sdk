import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { replicationSchema, type Replication } from "./replication.js";

export type DescribeReplicationsResponse = {
  /**
   * An optional pagination token provided by a previous request. If this parameter is specified,
   * the response includes only records beyond the marker, up to the value specified by MaxRecords.
   */
  marker?: string;
  /** The replication descriptions. */
  replications?: Replication[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeReplicationsResponseSchema: Schema<DescribeReplicationsResponse> =
  s.object<DescribeReplicationsResponse>(
    {
      marker: s.optional(s.string()),
      replications: s.optional(s.array(s.lazy(() => replicationSchema))),
      _keysMap: {
        marker: "Marker",
        replications: "Replications",
      },
    },
    { additionalProperties: s.json() },
  );
