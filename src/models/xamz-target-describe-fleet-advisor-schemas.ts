import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeFleetAdvisorSchemas = {
  AmazonDmSv20160101DescribeFleetAdvisorSchemas: "AmazonDMSv20160101.DescribeFleetAdvisorSchemas",
} as const;
export type XAmzTargetDescribeFleetAdvisorSchemas =
  | (typeof XAmzTargetDescribeFleetAdvisorSchemas)[keyof typeof XAmzTargetDescribeFleetAdvisorSchemas]
  | (string & {});

export const xAmzTargetDescribeFleetAdvisorSchemasSchema: EnumSchema<XAmzTargetDescribeFleetAdvisorSchemas> =
  s.enumOf<XAmzTargetDescribeFleetAdvisorSchemas>(XAmzTargetDescribeFleetAdvisorSchemas);
