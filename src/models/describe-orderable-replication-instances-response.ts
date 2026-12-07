import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  orderableReplicationInstanceSchema,
  type OrderableReplicationInstance,
} from "./orderable-replication-instance.js";

export type DescribeOrderableReplicationInstancesResponse = {
  /** The order-able replication instances available. */
  orderableReplicationInstances?: OrderableReplicationInstance[];
  /**
   * An optional pagination token provided by a previous request. If this parameter is specified,
   * the response includes only records beyond the marker, up to the value specified by MaxRecords.
   */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeOrderableReplicationInstancesResponseSchema: Schema<DescribeOrderableReplicationInstancesResponse> =
  s.object<DescribeOrderableReplicationInstancesResponse>(
    {
      orderableReplicationInstances: s.optional(s.array(s.lazy(() => orderableReplicationInstanceSchema))),
      marker: s.optional(s.string()),
      _keysMap: {
        orderableReplicationInstances: "OrderableReplicationInstances",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
