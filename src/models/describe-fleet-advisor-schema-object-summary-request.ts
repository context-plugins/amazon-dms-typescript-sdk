import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type DescribeFleetAdvisorSchemaObjectSummaryRequest = {
  /**
   * If you specify any of the following filters, the output includes information for only those
   * schema objects that meet the filter criteria: schema-id – The ID of the schema, for example
   * d4610ac5-e323-4ad9-bc50-eaf7249dfe9d. Example: describe-fleet-advisor-schema-object-summary
   * --filter Name="schema-id",Values="50"
   */
  filters?: Filter[];
  /**
   * End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web
   * Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the
   * Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor;
   * resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support. Sets
   * the maximum number of records returned in the response.
   */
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

export const describeFleetAdvisorSchemaObjectSummaryRequestSchema: Schema<DescribeFleetAdvisorSchemaObjectSummaryRequest> =
  s.object<DescribeFleetAdvisorSchemaObjectSummaryRequest>(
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
