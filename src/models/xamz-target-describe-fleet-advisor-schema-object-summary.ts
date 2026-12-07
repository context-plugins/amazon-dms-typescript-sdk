import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeFleetAdvisorSchemaObjectSummary = {
  AmazonDmSv20160101DescribeFleetAdvisorSchemaObjectSummary:
    "AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary",
} as const;
export type XAmzTargetDescribeFleetAdvisorSchemaObjectSummary =
  | (typeof XAmzTargetDescribeFleetAdvisorSchemaObjectSummary)[keyof typeof XAmzTargetDescribeFleetAdvisorSchemaObjectSummary]
  | (string & {});

export const xAmzTargetDescribeFleetAdvisorSchemaObjectSummarySchema: EnumSchema<XAmzTargetDescribeFleetAdvisorSchemaObjectSummary> =
  s.enumOf<XAmzTargetDescribeFleetAdvisorSchemaObjectSummary>(
    XAmzTargetDescribeFleetAdvisorSchemaObjectSummary,
  );
