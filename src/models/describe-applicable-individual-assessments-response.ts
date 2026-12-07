import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeApplicableIndividualAssessmentsResponse = {
  /**
   * List of names for the individual assessments supported by the premigration assessment run that
   * you start based on the specified request parameters. For more information on the available
   * individual assessments, including compatibility with different migration task configurations,
   * see Working with premigration assessment runs in the Database Migration Service User Guide.
   */
  individualAssessmentNames?: string[];
  /**
   * Pagination token returned for you to pass to a subsequent request. If you pass this token as
   * the Marker value in a subsequent request, the response includes only records beyond the marker,
   * up to the value specified in the request by MaxRecords.
   */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeApplicableIndividualAssessmentsResponseSchema: Schema<DescribeApplicableIndividualAssessmentsResponse> =
  s.object<DescribeApplicableIndividualAssessmentsResponse>(
    {
      individualAssessmentNames: s.optional(s.array(s.string())),
      marker: s.optional(s.string()),
      _keysMap: {
        individualAssessmentNames: "IndividualAssessmentNames",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
