import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  fleetAdvisorSchemaObjectResponseSchema,
  type FleetAdvisorSchemaObjectResponse,
} from "./fleet-advisor-schema-object-response.js";

export type DescribeFleetAdvisorSchemaObjectSummaryResponse = {
  /** A collection of FleetAdvisorSchemaObjectResponse objects. */
  fleetAdvisorSchemaObjects?: FleetAdvisorSchemaObjectResponse[];
  /**
   * If NextToken is returned, there are more results available. The value of NextToken is a unique
   * pagination token for each page. Make the call again using the returned token to retrieve the
   * next page. Keep all other arguments unchanged.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFleetAdvisorSchemaObjectSummaryResponseSchema: Schema<DescribeFleetAdvisorSchemaObjectSummaryResponse> =
  s.object<DescribeFleetAdvisorSchemaObjectSummaryResponse>(
    {
      fleetAdvisorSchemaObjects: s.optional(s.array(s.lazy(() => fleetAdvisorSchemaObjectResponseSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        fleetAdvisorSchemaObjects: "FleetAdvisorSchemaObjects",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
