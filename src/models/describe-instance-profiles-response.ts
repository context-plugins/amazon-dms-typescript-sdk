import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { instanceProfileSchema, type InstanceProfile } from "./instance-profile.js";

export type DescribeInstanceProfilesResponse = {
  /**
   * Specifies the unique pagination token that makes it possible to display the next page of
   * results. If this parameter is specified, the response includes only records beyond the marker,
   * up to the value specified by MaxRecords. If Marker is returned by a previous response, there
   * are more results available. The value of Marker is a unique pagination token for each page. To
   * retrieve the next page, make the call again using the returned token and keeping all other
   * arguments unchanged.
   */
  marker?: string;
  /** A description of instance profiles. */
  instanceProfiles?: InstanceProfile[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeInstanceProfilesResponseSchema: Schema<DescribeInstanceProfilesResponse> =
  s.object<DescribeInstanceProfilesResponse>(
    {
      marker: s.optional(s.string()),
      instanceProfiles: s.optional(s.array(s.lazy(() => instanceProfileSchema))),
      _keysMap: {
        marker: "Marker",
        instanceProfiles: "InstanceProfiles",
      },
    },
    { additionalProperties: s.json() },
  );
