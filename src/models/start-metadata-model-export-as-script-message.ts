import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  originStartMetadataModelExportAsScriptMessageSchema,
  type OriginStartMetadataModelExportAsScriptMessage,
} from "./origin-start-metadata-model-export-as-script-message.js";

export type StartMetadataModelExportAsScriptMessage = {
  /** The migration project name or Amazon Resource Name (ARN). */
  migrationProjectIdentifier: string;
  /**
   * A JSON string that identifies the metadata models to export as a SQL script. For the selection
   * rule format and examples, see Selection rules in DMS Schema Conversion. Usage: Accepts source
   * or target selection rules depending on the Origin parameter. The server-name in the object
   * locator must match the corresponding data provider. Supports explicit, include, and exclude
   * rule actions.
   */
  selectionRules: string;
  /** Specifies the metadata tree to export from. */
  origin: OriginStartMetadataModelExportAsScriptMessage;
  /**
   * The name for the exported file. When you omit this parameter, the service generates a name from
   * the data provider engine name and an export timestamp.
   */
  fileName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startMetadataModelExportAsScriptMessageSchema: Schema<StartMetadataModelExportAsScriptMessage> =
  s.object<StartMetadataModelExportAsScriptMessage>(
    {
      migrationProjectIdentifier: s.string(),
      selectionRules: s.string(),
      origin: originStartMetadataModelExportAsScriptMessageSchema,
      fileName: s.optional(s.string()),
      _keysMap: {
        migrationProjectIdentifier: "MigrationProjectIdentifier",
        selectionRules: "SelectionRules",
        origin: "Origin",
        fileName: "FileName",
      },
    },
    { additionalProperties: s.json() },
  );
