import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { recommendationSchema, type Recommendation } from "./recommendation.js";

export type DescribeRecommendationsResponse = {
  /**
   * The unique pagination token returned for you to pass to a subsequent request. Fleet Advisor
   * returns this token when the number of records in the response is greater than the MaxRecords
   * value. To retrieve the next page, make the call again using the returned token and keeping all
   * other arguments unchanged.
   */
  nextToken?: string;
  /**
   * The list of recommendations of target engines that Fleet Advisor created for the source
   * database.
   */
  recommendations?: Recommendation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRecommendationsResponseSchema: Schema<DescribeRecommendationsResponse> =
  s.object<DescribeRecommendationsResponse>(
    {
      nextToken: s.optional(s.string()),
      recommendations: s.optional(s.array(s.lazy(() => recommendationSchema))),
      _keysMap: {
        nextToken: "NextToken",
        recommendations: "Recommendations",
      },
    },
    { additionalProperties: s.json() },
  );
