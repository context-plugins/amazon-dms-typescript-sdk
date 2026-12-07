import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metadataModelPropertiesSchema, type MetadataModelProperties } from "./metadata-model-properties.js";

export type StartMetadataModelCreationMessage = {
  /** The migration project name or Amazon Resource Name (ARN). */
  migrationProjectIdentifier: string;
  /**
   * A JSON string that identifies the source schema for the metadata model. For the selection rule
   * format and examples, see Selection rules in DMS Schema Conversion. Usage: Accepts only source
   * selection rules, where server-name in the object locator matches the source data provider.
   * Supports only explicit rule actions. Exactly one rule is allowed.
   */
  selectionRules: string;
  /** The name for the metadata model to use in subsequent operations. */
  metadataModelName: string;
  /** Exactly one member is set. */
  properties: MetadataModelProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startMetadataModelCreationMessageSchema: Schema<StartMetadataModelCreationMessage> =
  s.object<StartMetadataModelCreationMessage>(
    {
      migrationProjectIdentifier: s.string(),
      selectionRules: s.string(),
      metadataModelName: s.string(),
      properties: metadataModelPropertiesSchema,
      _keysMap: {
        migrationProjectIdentifier: "MigrationProjectIdentifier",
        selectionRules: "SelectionRules",
        metadataModelName: "MetadataModelName",
        properties: "Properties",
      },
    },
    { additionalProperties: s.json() },
  );
