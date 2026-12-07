import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartMetadataModelConversionMessage = {
  /** The migration project name or Amazon Resource Name (ARN). */
  migrationProjectIdentifier: string;
  /**
   * A JSON string that identifies the metadata models to convert. For the selection rule format and
   * examples, see Selection rules in DMS Schema Conversion. Usage: Accepts only source selection
   * rules, where server-name in the object locator matches the source data provider. Supports
   * explicit, include, and exclude rule actions.
   */
  selectionRules: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startMetadataModelConversionMessageSchema: Schema<StartMetadataModelConversionMessage> =
  s.object<StartMetadataModelConversionMessage>(
    {
      migrationProjectIdentifier: s.string(),
      selectionRules: s.string(),
      _keysMap: {
        migrationProjectIdentifier: "MigrationProjectIdentifier",
        selectionRules: "SelectionRules",
      },
    },
    { additionalProperties: s.json() },
  );
