import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type DescribeFleetAdvisorDatabasesRequest = {
  /**
   * If you specify any of the following filters, the output includes information for only those
   * databases that meet the filter criteria: database-id – The ID of the database. database-name –
   * The name of the database. database-engine – The name of the database engine. server-ip-address
   * – The IP address of the database server. database-ip-address – The IP address of the database.
   * collector-name – The name of the associated Fleet Advisor collector. An example is:
   * describe-fleet-advisor-databases --filter Name="database-id",Values="45"
   */
  filters?: Filter[];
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

export const describeFleetAdvisorDatabasesRequestSchema: Schema<DescribeFleetAdvisorDatabasesRequest> =
  s.object<DescribeFleetAdvisorDatabasesRequest>(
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
