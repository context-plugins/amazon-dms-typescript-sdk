import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorDetailsSchema, type ErrorDetails } from "./error-details.js";
import { exportSqlDetailsSchema, type ExportSqlDetails } from "./export-sql-details.js";
import { progressSchema, type Progress } from "./progress.js";

export type SchemaConversionRequest = {
  /**
   * The schema conversion operation status. Possible values: RECEIVED – The operation is received
   * but not yet queued for processing. IN_PROGRESS – The operation is queued or actively running.
   * SUCCESS – The operation completed successfully. FAILED – The operation did not complete.
   * CANCELING – The operation is being canceled. The operation might still succeed or fail before
   * cancellation takes effect. CANCELED – The operation was canceled before completion.
   */
  status?: string;
  /** The identifier for the schema conversion action. */
  requestIdentifier?: string;
  /** The migration project ARN. */
  migrationProjectArn?: string;
  /** Exactly one member is set. */
  error?: ErrorDetails;
  exportSqlDetails?: ExportSqlDetails;
  progress?: Progress;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const schemaConversionRequestSchema: Schema<SchemaConversionRequest> =
  s.object<SchemaConversionRequest>(
    {
      status: s.optional(s.string()),
      requestIdentifier: s.optional(s.string()),
      migrationProjectArn: s.optional(s.string()),
      error: s.optional(s.lazy(() => errorDetailsSchema)),
      exportSqlDetails: s.optional(s.lazy(() => exportSqlDetailsSchema)),
      progress: s.optional(s.lazy(() => progressSchema)),
      _keysMap: {
        status: "Status",
        requestIdentifier: "RequestIdentifier",
        migrationProjectArn: "MigrationProjectArn",
        error: "Error",
        exportSqlDetails: "ExportSqlDetails",
        progress: "Progress",
      },
    },
    { additionalProperties: s.json() },
  );
