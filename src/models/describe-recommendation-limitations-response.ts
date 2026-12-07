import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { limitationSchema, type Limitation } from "./limitation.js";

export type DescribeRecommendationLimitationsResponse = {
  /**
   * The unique pagination token returned for you to pass to a subsequent request. Fleet Advisor
   * returns this token when the number of records in the response is greater than the MaxRecords
   * value. To retrieve the next page, make the call again using the returned token and keeping all
   * other arguments unchanged.
   */
  nextToken?: string;
  /** The list of limitations for recommendations of target Amazon Web Services engines. */
  limitations?: Limitation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRecommendationLimitationsResponseSchema: Schema<DescribeRecommendationLimitationsResponse> =
  s.object<DescribeRecommendationLimitationsResponse>(
    {
      nextToken: s.optional(s.string()),
      limitations: s.optional(s.array(s.lazy(() => limitationSchema))),
      _keysMap: {
        nextToken: "NextToken",
        limitations: "Limitations",
      },
    },
    { additionalProperties: s.json() },
  );
