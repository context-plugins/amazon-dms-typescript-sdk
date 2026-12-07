import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartReplicationTaskAssessment = {
  AmazonDmSv20160101StartReplicationTaskAssessment: "AmazonDMSv20160101.StartReplicationTaskAssessment",
} as const;
export type XAmzTargetStartReplicationTaskAssessment =
  | (typeof XAmzTargetStartReplicationTaskAssessment)[keyof typeof XAmzTargetStartReplicationTaskAssessment]
  | (string & {});

export const xAmzTargetStartReplicationTaskAssessmentSchema: EnumSchema<XAmzTargetStartReplicationTaskAssessment> =
  s.enumOf<XAmzTargetStartReplicationTaskAssessment>(XAmzTargetStartReplicationTaskAssessment);
