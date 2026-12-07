import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fleetAdvisorLsaAnalysisResponseSchema,
  type FleetAdvisorLsaAnalysisResponse,
} from "./fleet-advisor-lsa-analysis-response.js";

export type DescribeFleetAdvisorLsaAnalysisResponse = {
  /** A list of FleetAdvisorLsaAnalysisResponse objects. */
  analysis?: FleetAdvisorLsaAnalysisResponse[];
  /**
   * If NextToken is returned, there are more results available. The value of NextToken is a unique
   * pagination token for each page. Make the call again using the returned token to retrieve the
   * next page. Keep all other arguments unchanged.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFleetAdvisorLsaAnalysisResponseSchema: Schema<DescribeFleetAdvisorLsaAnalysisResponse> =
  s.object<DescribeFleetAdvisorLsaAnalysisResponse>(
    {
      analysis: s.optional(s.array(s.lazy(() => fleetAdvisorLsaAnalysisResponseSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        analysis: "Analysis",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
