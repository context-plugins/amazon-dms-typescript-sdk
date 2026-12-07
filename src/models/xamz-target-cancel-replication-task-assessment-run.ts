import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCancelReplicationTaskAssessmentRun = {
  AmazonDmSv20160101CancelReplicationTaskAssessmentRun:
    "AmazonDMSv20160101.CancelReplicationTaskAssessmentRun",
} as const;
export type XAmzTargetCancelReplicationTaskAssessmentRun =
  | (typeof XAmzTargetCancelReplicationTaskAssessmentRun)[keyof typeof XAmzTargetCancelReplicationTaskAssessmentRun]
  | (string & {});

export const xAmzTargetCancelReplicationTaskAssessmentRunSchema: EnumSchema<XAmzTargetCancelReplicationTaskAssessmentRun> =
  s.enumOf<XAmzTargetCancelReplicationTaskAssessmentRun>(XAmzTargetCancelReplicationTaskAssessmentRun);
