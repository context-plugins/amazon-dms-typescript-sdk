import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { schemaResponseSchema, type SchemaResponse } from "./schema-response.js";

export type DescribeFleetAdvisorSchemasResponse = {
  /** A collection of SchemaResponse objects. */
  fleetAdvisorSchemas?: SchemaResponse[];
  /**
   * If NextToken is returned, there are more results available. The value of NextToken is a unique
   * pagination token for each page. Make the call again using the returned token to retrieve the
   * next page. Keep all other arguments unchanged.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFleetAdvisorSchemasResponseSchema: Schema<DescribeFleetAdvisorSchemasResponse> =
  s.object<DescribeFleetAdvisorSchemasResponse>(
    {
      fleetAdvisorSchemas: s.optional(s.array(s.lazy(() => schemaResponseSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        fleetAdvisorSchemas: "FleetAdvisorSchemas",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
