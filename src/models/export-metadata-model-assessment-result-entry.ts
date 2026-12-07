import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExportMetadataModelAssessmentResultEntry = {
  /** The object key for the object containing the exported metadata model assessment. */
  s3ObjectKey?: string;
  /** The URL for the object containing the exported metadata model assessment. */
  objectUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportMetadataModelAssessmentResultEntrySchema: Schema<ExportMetadataModelAssessmentResultEntry> =
  s.object<ExportMetadataModelAssessmentResultEntry>(
    {
      s3ObjectKey: s.optional(s.string()),
      objectUrl: s.optional(s.string()),
      _keysMap: {
        s3ObjectKey: "S3ObjectKey",
        objectUrl: "ObjectURL",
      },
    },
    { additionalProperties: s.json() },
  );
