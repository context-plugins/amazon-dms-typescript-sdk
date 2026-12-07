import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { supportedEndpointTypeSchema, type SupportedEndpointType } from "./supported-endpoint-type.js";

export type DescribeEndpointTypesResponse = {
  /**
   * An optional pagination token provided by a previous request. If this parameter is specified,
   * the response includes only records beyond the marker, up to the value specified by MaxRecords.
   */
  marker?: string;
  /** The types of endpoints that are supported. */
  supportedEndpointTypes?: SupportedEndpointType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEndpointTypesResponseSchema: Schema<DescribeEndpointTypesResponse> =
  s.object<DescribeEndpointTypesResponse>(
    {
      marker: s.optional(s.string()),
      supportedEndpointTypes: s.optional(s.array(s.lazy(() => supportedEndpointTypeSchema))),
      _keysMap: {
        marker: "Marker",
        supportedEndpointTypes: "SupportedEndpointTypes",
      },
    },
    { additionalProperties: s.json() },
  );
