import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type DescribeRecommendationLimitationsRequest = {
  /**
   * Filters applied to the limitations described in the form of key-value pairs. Valid filter
   * names: database-id | engine-name
   */
  filters?: Filter[];
  /**
   * The maximum number of records to include in the response. If more records exist than the
   * specified MaxRecords value, Fleet Advisor includes a pagination token in the response so that
   * you can retrieve the remaining results.
   */
  maxRecords?: number;
  /**
   * Specifies the unique pagination token that makes it possible to display the next page of
   * results. If this parameter is specified, the response includes only records beyond the marker,
   * up to the value specified by MaxRecords. If NextToken is returned by a previous response, there
   * are more results available. The value of NextToken is a unique pagination token for each page.
   * Make the call again using the returned token to retrieve the next page. Keep all other
   * arguments unchanged.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRecommendationLimitationsRequestSchema: Schema<DescribeRecommendationLimitationsRequest> =
  s.object<DescribeRecommendationLimitationsRequest>(
    {
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      maxRecords: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        filters: "Filters",
        maxRecords: "MaxRecords",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
