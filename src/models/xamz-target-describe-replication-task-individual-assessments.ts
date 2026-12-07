import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeReplicationTaskIndividualAssessments = {
  AmazonDmSv20160101DescribeReplicationTaskIndividualAssessments:
    "AmazonDMSv20160101.DescribeReplicationTaskIndividualAssessments",
} as const;
export type XAmzTargetDescribeReplicationTaskIndividualAssessments =
  | (typeof XAmzTargetDescribeReplicationTaskIndividualAssessments)[keyof typeof XAmzTargetDescribeReplicationTaskIndividualAssessments]
  | (string & {});

export const xAmzTargetDescribeReplicationTaskIndividualAssessmentsSchema: EnumSchema<XAmzTargetDescribeReplicationTaskIndividualAssessments> =
  s.enumOf<XAmzTargetDescribeReplicationTaskIndividualAssessments>(
    XAmzTargetDescribeReplicationTaskIndividualAssessments,
  );
