import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeFleetAdvisorLsaAnalysis = {
  AmazonDmSv20160101DescribeFleetAdvisorLsaAnalysis: "AmazonDMSv20160101.DescribeFleetAdvisorLsaAnalysis",
} as const;
export type XAmzTargetDescribeFleetAdvisorLsaAnalysis =
  | (typeof XAmzTargetDescribeFleetAdvisorLsaAnalysis)[keyof typeof XAmzTargetDescribeFleetAdvisorLsaAnalysis]
  | (string & {});

export const xAmzTargetDescribeFleetAdvisorLsaAnalysisSchema: EnumSchema<XAmzTargetDescribeFleetAdvisorLsaAnalysis> =
  s.enumOf<XAmzTargetDescribeFleetAdvisorLsaAnalysis>(XAmzTargetDescribeFleetAdvisorLsaAnalysis);
