import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  exportMetadataModelAssessmentResultEntrySchema,
  type ExportMetadataModelAssessmentResultEntry,
} from "./export-metadata-model-assessment-result-entry.js";

export type ExportMetadataModelAssessmentResponse = {
  pdfReport?: ExportMetadataModelAssessmentResultEntry;
  csvReport?: ExportMetadataModelAssessmentResultEntry;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportMetadataModelAssessmentResponseSchema: Schema<ExportMetadataModelAssessmentResponse> =
  s.object<ExportMetadataModelAssessmentResponse>(
    {
      pdfReport: s.optional(s.lazy(() => exportMetadataModelAssessmentResultEntrySchema)),
      csvReport: s.optional(s.lazy(() => exportMetadataModelAssessmentResultEntrySchema)),
      _keysMap: {
        pdfReport: "PdfReport",
        csvReport: "CsvReport",
      },
    },
    { additionalProperties: s.json() },
  );
