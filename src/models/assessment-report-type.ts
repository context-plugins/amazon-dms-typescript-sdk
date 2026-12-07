import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const AssessmentReportType = {
  Pdf: "pdf",
  Csv: "csv",
} as const;
export type AssessmentReportType =
  | (typeof AssessmentReportType)[keyof typeof AssessmentReportType]
  | (string & {});

export const assessmentReportTypeSchema: EnumSchema<AssessmentReportType> =
  s.enumOf<AssessmentReportType>(AssessmentReportType);
