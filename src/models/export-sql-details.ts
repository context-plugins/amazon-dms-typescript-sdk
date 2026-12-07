import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ExportSqlDetails = {
  /** The Amazon S3 URI of the object that contains the ZIP archive with exported DDL scripts. */
  s3ObjectKey?: string;
  /** The URL of the Amazon S3 object that contains the ZIP archive with exported DDL scripts. */
  objectUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exportSqlDetailsSchema: Schema<ExportSqlDetails> = s.object<ExportSqlDetails>(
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
