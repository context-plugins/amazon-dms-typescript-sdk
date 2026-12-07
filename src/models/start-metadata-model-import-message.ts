import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  originStartMetadataModelImportMessageSchema,
  type OriginStartMetadataModelImportMessage,
} from "./origin-start-metadata-model-import-message.js";

export type StartMetadataModelImportMessage = {
  /** The migration project name or Amazon Resource Name (ARN). */
  migrationProjectIdentifier: string;
  /**
   * A JSON string that identifies the metadata models to import from the data provider. For the
   * selection rule format and examples, see Selection rules in DMS Schema Conversion. Usage:
   * Accepts source or target selection rules depending on the Origin parameter. The server-name in
   * the object locator must match the corresponding data provider. Supports explicit, include, and
   * exclude rule actions.
   */
  selectionRules: string;
  /**
   * Specifies the metadata tree to import into. You cannot import from a virtual target data
   * provider.
   */
  origin: OriginStartMetadataModelImportMessage;
  /**
   * Specifies whether to refresh the selected metadata models from the data provider. When true,
   * the import reloads the selected metadata models with current definitions and removes their
   * existing subtree. When false (default), the import loads the full subtree that has not yet been
   * loaded into the metadata tree.
   */
  refresh?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startMetadataModelImportMessageSchema: Schema<StartMetadataModelImportMessage> =
  s.object<StartMetadataModelImportMessage>(
    {
      migrationProjectIdentifier: s.string(),
      selectionRules: s.string(),
      origin: originStartMetadataModelImportMessageSchema,
      refresh: s.optional(s.boolean()),
      _keysMap: {
        migrationProjectIdentifier: "MigrationProjectIdentifier",
        selectionRules: "SelectionRules",
        origin: "Origin",
        refresh: "Refresh",
      },
    },
    { additionalProperties: s.json() },
  );
