import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartReplicationTaskAssessmentRun = {
  AmazonDmSv20160101StartReplicationTaskAssessmentRun: "AmazonDMSv20160101.StartReplicationTaskAssessmentRun",
} as const;
export type XAmzTargetStartReplicationTaskAssessmentRun =
  | (typeof XAmzTargetStartReplicationTaskAssessmentRun)[keyof typeof XAmzTargetStartReplicationTaskAssessmentRun]
  | (string & {});

export const xAmzTargetStartReplicationTaskAssessmentRunSchema: EnumSchema<XAmzTargetStartReplicationTaskAssessmentRun> =
  s.enumOf<XAmzTargetStartReplicationTaskAssessmentRun>(XAmzTargetStartReplicationTaskAssessmentRun);
