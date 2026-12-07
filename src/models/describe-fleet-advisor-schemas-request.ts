import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type DescribeFleetAdvisorSchemasRequest = {
  /**
   * If you specify any of the following filters, the output includes information for only those
   * schemas that meet the filter criteria: complexity – The schema's complexity, for example
   * Simple. database-id – The ID of the schema's database. database-ip-address – The IP address of
   * the schema's database. database-name – The name of the schema's database. database-engine – The
   * name of the schema database's engine. original-schema-name – The name of the schema's
   * database's main schema. schema-id – The ID of the schema, for example 15. schema-name – The
   * name of the schema. server-ip-address – The IP add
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

export const describeFleetAdvisorSchemasRequestSchema: Schema<DescribeFleetAdvisorSchemasRequest> =
  s.object<DescribeFleetAdvisorSchemasRequest>(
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
