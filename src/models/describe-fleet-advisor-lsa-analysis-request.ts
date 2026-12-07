import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeFleetAdvisorLsaAnalysisRequest = {
  /** Sets the maximum number of records returned in the response. */
  maxRecords?: number;
  /**
   * If NextToken is returned by a previous response, there are more results available. The value of
   * NextToken is a unique pagination token for each page. Make the call again using the returned
   * token to retrieve the next page. Keep all other arguments unchanged.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFleetAdvisorLsaAnalysisRequestSchema: Schema<DescribeFleetAdvisorLsaAnalysisRequest> =
  s.object<DescribeFleetAdvisorLsaAnalysisRequest>(
    {
      maxRecords: s.optional(s.int()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        maxRecords: "MaxRecords",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
