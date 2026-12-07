import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeReplicationTaskAssessmentResults = {
  AmazonDmSv20160101DescribeReplicationTaskAssessmentResults:
    "AmazonDMSv20160101.DescribeReplicationTaskAssessmentResults",
} as const;
export type XAmzTargetDescribeReplicationTaskAssessmentResults =
  | (typeof XAmzTargetDescribeReplicationTaskAssessmentResults)[keyof typeof XAmzTargetDescribeReplicationTaskAssessmentResults]
  | (string & {});

export const xAmzTargetDescribeReplicationTaskAssessmentResultsSchema: EnumSchema<XAmzTargetDescribeReplicationTaskAssessmentResults> =
  s.enumOf<XAmzTargetDescribeReplicationTaskAssessmentResults>(
    XAmzTargetDescribeReplicationTaskAssessmentResults,
  );
