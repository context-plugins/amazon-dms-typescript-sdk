import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type DescribeInstanceProfilesMessage = {
  /**
   * The filters to apply to the instance profiles. The following filter names are supported:
   * instance-profile-identifier – The instance profile name or ARN.
   */
  filters?: Filter[];
  /**
   * The maximum number of records to include in the response. If more records exist than the
   * specified MaxRecords value, DMS includes a pagination token in the response so that you can
   * retrieve the remaining results.
   */
  maxRecords?: number;
  /**
   * Specifies the unique pagination token that makes it possible to display the next page of
   * results. If this parameter is specified, the response includes only records beyond the marker,
   * up to the value specified by MaxRecords. If Marker is returned by a previous response, there
   * are more results available. The value of Marker is a unique pagination token for each page. To
   * retrieve the next page, make the call again using the returned token and keeping all other
   * arguments unchanged.
   */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeInstanceProfilesMessageSchema: Schema<DescribeInstanceProfilesMessage> =
  s.object<DescribeInstanceProfilesMessage>(
    {
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxRecords: s.optional(s.int()),
      marker: s.optional(s.string()),
      _keysMap: {
        filters: "Filters",
        maxRecords: "MaxRecords",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
