import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { connectionSchema, type Connection } from "./connection.js";

export type DescribeConnectionsResponse = {
  /**
   * An optional pagination token provided by a previous request. If this parameter is specified,
   * the response includes only records beyond the marker, up to the value specified by MaxRecords.
   */
  marker?: string;
  /** A description of the connections. */
  connections?: Connection[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeConnectionsResponseSchema: Schema<DescribeConnectionsResponse> =
  s.object<DescribeConnectionsResponse>(
    {
      marker: s.optional(s.string()),
      connections: s.optional(s.array(s.lazy(() => connectionSchema))),
      _keysMap: {
        marker: "Marker",
        connections: "Connections",
      },
    },
    { additionalProperties: s.json() },
  );
