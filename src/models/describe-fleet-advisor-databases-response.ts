import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { databaseResponseSchema, type DatabaseResponse } from "./database-response.js";

export type DescribeFleetAdvisorDatabasesResponse = {
  /**
   * Provides descriptions of the Fleet Advisor collector databases, including the database's
   * collector, ID, and name.
   */
  databases?: DatabaseResponse[];
  /**
   * If NextToken is returned, there are more results available. The value of NextToken is a unique
   * pagination token for each page. Make the call again using the returned token to retrieve the
   * next page. Keep all other arguments unchanged.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeFleetAdvisorDatabasesResponseSchema: Schema<DescribeFleetAdvisorDatabasesResponse> =
  s.object<DescribeFleetAdvisorDatabasesResponse>(
    {
      databases: s.optional(s.array(s.lazy(() => databaseResponseSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        databases: "Databases",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
