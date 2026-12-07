import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { endpointSchema, type Endpoint } from "./endpoint.js";

export type DescribeEndpointsResponse = {
  /**
   * An optional pagination token provided by a previous request. If this parameter is specified,
   * the response includes only records beyond the marker, up to the value specified by MaxRecords.
   */
  marker?: string;
  /** Endpoint description. */
  endpoints?: Endpoint[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEndpointsResponseSchema: Schema<DescribeEndpointsResponse> =
  s.object<DescribeEndpointsResponse>(
    {
      marker: s.optional(s.string()),
      endpoints: s.optional(s.array(s.lazy(() => endpointSchema))),
      _keysMap: {
        marker: "Marker",
        endpoints: "Endpoints",
      },
    },
    { additionalProperties: s.json() },
  );
