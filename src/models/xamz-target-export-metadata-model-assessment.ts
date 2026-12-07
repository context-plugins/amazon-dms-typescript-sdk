import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetExportMetadataModelAssessment = {
  AmazonDmSv20160101ExportMetadataModelAssessment: "AmazonDMSv20160101.ExportMetadataModelAssessment",
} as const;
export type XAmzTargetExportMetadataModelAssessment =
  | (typeof XAmzTargetExportMetadataModelAssessment)[keyof typeof XAmzTargetExportMetadataModelAssessment]
  | (string & {});

export const xAmzTargetExportMetadataModelAssessmentSchema: EnumSchema<XAmzTargetExportMetadataModelAssessment> =
  s.enumOf<XAmzTargetExportMetadataModelAssessment>(XAmzTargetExportMetadataModelAssessment);
