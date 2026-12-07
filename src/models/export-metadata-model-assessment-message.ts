import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { assessmentReportTypeSchema, type AssessmentReportType } from "./assessment-report-type.js";

export type ExportMetadataModelAssessmentMessage = {
  /** The migration project name or Amazon Resource Name (ARN). */
  migrationProjectIdentifier: string;
  /**
   * A JSON string that identifies the metadata models to export a conversion assessment report for.
   * For the selection rule format and examples, see Selection rules in DMS Schema Conversion.
   * Usage: Accepts only source selection rules, where server-name in the object locator matches the
   * source data provider. Supports only explicit rule actions.
   */
  selectionRules: string;
  /** The name of the assessment file to create in your Amazon S3 bucket. */
  fileName?: string;
  /** The file format of the assessment file. */
  assessmentReportTypes?: AssessmentReportType[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportMetadataModelAssessmentMessageSchema: Schema<ExportMetadataModelAssessmentMessage> =
  s.object<ExportMetadataModelAssessmentMessage>(
    {
      migrationProjectIdentifier: s.string(),
      selectionRules: s.string(),
      fileName: s.optional(s.string()),
      assessmentReportTypes: s.optional(s.array(s.lazy(() => assessmentReportTypeSchema))),
      _keysMap: {
        migrationProjectIdentifier: "MigrationProjectIdentifier",
        selectionRules: "SelectionRules",
        fileName: "FileName",
        assessmentReportTypes: "AssessmentReportTypes",
      },
    },
    { additionalProperties: s.json() },
  );
