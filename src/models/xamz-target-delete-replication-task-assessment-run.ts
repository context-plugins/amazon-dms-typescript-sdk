import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteReplicationTaskAssessmentRun = {
  AmazonDmSv20160101DeleteReplicationTaskAssessmentRun:
    "AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun",
} as const;
export type XAmzTargetDeleteReplicationTaskAssessmentRun =
  | (typeof XAmzTargetDeleteReplicationTaskAssessmentRun)[keyof typeof XAmzTargetDeleteReplicationTaskAssessmentRun]
  | (string & {});

export const xAmzTargetDeleteReplicationTaskAssessmentRunSchema: EnumSchema<XAmzTargetDeleteReplicationTaskAssessmentRun> =
  s.enumOf<XAmzTargetDeleteReplicationTaskAssessmentRun>(XAmzTargetDeleteReplicationTaskAssessmentRun);
