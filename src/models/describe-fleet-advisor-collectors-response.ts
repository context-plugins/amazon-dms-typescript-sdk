import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { collectorResponseSchema, type CollectorResponse } from "./collector-response.js";

export type DescribeFleetAdvisorCollectorsResponse = {
  /**
   * Provides descriptions of the Fleet Advisor collectors, including the collectors' name and ID,
   * and the latest inventory data.
   */
  collectors?: CollectorResponse[];
  /**
   * If NextToken is returned, there are more results available. The value of NextToken is a unique
   * pagination token for each page. Make the call again using the returned token to retrieve the
   * next page. Keep all other arguments unchanged.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFleetAdvisorCollectorsResponseSchema: Schema<DescribeFleetAdvisorCollectorsResponse> =
  s.object<DescribeFleetAdvisorCollectorsResponse>(
    {
      collectors: s.optional(s.array(s.lazy(() => collectorResponseSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        collectors: "Collectors",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
