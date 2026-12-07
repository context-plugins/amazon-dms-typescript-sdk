import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRunFleetAdvisorLsaAnalysis = {
  AmazonDmSv20160101RunFleetAdvisorLsaAnalysis: "AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis",
} as const;
export type XAmzTargetRunFleetAdvisorLsaAnalysis =
  | (typeof XAmzTargetRunFleetAdvisorLsaAnalysis)[keyof typeof XAmzTargetRunFleetAdvisorLsaAnalysis]
  | (string & {});

export const xAmzTargetRunFleetAdvisorLsaAnalysisSchema: EnumSchema<XAmzTargetRunFleetAdvisorLsaAnalysis> =
  s.enumOf<XAmzTargetRunFleetAdvisorLsaAnalysis>(XAmzTargetRunFleetAdvisorLsaAnalysis);
