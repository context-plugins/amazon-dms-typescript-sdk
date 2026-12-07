import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeReplicationTaskAssessmentRuns = {
  AmazonDmSv20160101DescribeReplicationTaskAssessmentRuns:
    "AmazonDMSv20160101.DescribeReplicationTaskAssessmentRuns",
} as const;
export type XAmzTargetDescribeReplicationTaskAssessmentRuns =
  | (typeof XAmzTargetDescribeReplicationTaskAssessmentRuns)[keyof typeof XAmzTargetDescribeReplicationTaskAssessmentRuns]
  | (string & {});

export const xAmzTargetDescribeReplicationTaskAssessmentRunsSchema: EnumSchema<XAmzTargetDescribeReplicationTaskAssessmentRuns> =
  s.enumOf<XAmzTargetDescribeReplicationTaskAssessmentRuns>(XAmzTargetDescribeReplicationTaskAssessmentRuns);
