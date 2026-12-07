import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartMetadataModelAssessment = {
  AmazonDmSv20160101StartMetadataModelAssessment: "AmazonDMSv20160101.StartMetadataModelAssessment",
} as const;
export type XAmzTargetStartMetadataModelAssessment =
  | (typeof XAmzTargetStartMetadataModelAssessment)[keyof typeof XAmzTargetStartMetadataModelAssessment]
  | (string & {});

export const xAmzTargetStartMetadataModelAssessmentSchema: EnumSchema<XAmzTargetStartMetadataModelAssessment> =
  s.enumOf<XAmzTargetStartMetadataModelAssessment>(XAmzTargetStartMetadataModelAssessment);
