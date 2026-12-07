import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { endpointSettingSchema, type EndpointSetting } from "./endpoint-setting.js";

export type DescribeEndpointSettingsResponse = {
  /**
   * An optional pagination token provided by a previous request. If this parameter is specified,
   * the response includes only records beyond the marker, up to the value specified by MaxRecords.
   */
  marker?: string;
  /** Descriptions of the endpoint settings available for your source or target database engine. */
  endpointSettings?: EndpointSetting[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEndpointSettingsResponseSchema: Schema<DescribeEndpointSettingsResponse> =
  s.object<DescribeEndpointSettingsResponse>(
    {
      marker: s.optional(s.string()),
      endpointSettings: s.optional(s.array(s.lazy(() => endpointSettingSchema))),
      _keysMap: {
        marker: "Marker",
        endpointSettings: "EndpointSettings",
      },
    },
    { additionalProperties: s.json() },
  );
