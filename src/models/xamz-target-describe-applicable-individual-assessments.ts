import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeApplicableIndividualAssessments = {
  AmazonDmSv20160101DescribeApplicableIndividualAssessments:
    "AmazonDMSv20160101.DescribeApplicableIndividualAssessments",
} as const;
export type XAmzTargetDescribeApplicableIndividualAssessments =
  | (typeof XAmzTargetDescribeApplicableIndividualAssessments)[keyof typeof XAmzTargetDescribeApplicableIndividualAssessments]
  | (string & {});

export const xAmzTargetDescribeApplicableIndividualAssessmentsSchema: EnumSchema<XAmzTargetDescribeApplicableIndividualAssessments> =
  s.enumOf<XAmzTargetDescribeApplicableIndividualAssessments>(
    XAmzTargetDescribeApplicableIndividualAssessments,
  );
