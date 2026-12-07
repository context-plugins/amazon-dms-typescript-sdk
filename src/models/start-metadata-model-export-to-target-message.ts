import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartMetadataModelExportToTargetMessage = {
  /** The migration project name or Amazon Resource Name (ARN). */
  migrationProjectIdentifier: string;
  /**
   * A JSON string that identifies the metadata models to export to the target database. For the
   * selection rule format and examples, see Selection rules in DMS Schema Conversion. Usage:
   * Accepts only target selection rules, where server-name in the object locator matches the target
   * data provider. Supports explicit, include, and exclude rule actions.
   */
  selectionRules: string;
  /**
   * Specifies whether to overwrite the extension pack if one already exists on the target database.
   * The default value is true.
   */
  overwriteExtensionPack?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startMetadataModelExportToTargetMessageSchema: Schema<StartMetadataModelExportToTargetMessage> =
  s.object<StartMetadataModelExportToTargetMessage>(
    {
      migrationProjectIdentifier: s.string(),
      selectionRules: s.string(),
      overwriteExtensionPack: s.optional(s.boolean()),
      _keysMap: {
        migrationProjectIdentifier: "MigrationProjectIdentifier",
        selectionRules: "SelectionRules",
        overwriteExtensionPack: "OverwriteExtensionPack",
      },
    },
    { additionalProperties: s.json() },
  );
