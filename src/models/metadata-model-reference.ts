import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MetadataModelReference = {
  /** The name of the metadata model. */
  metadataModelName?: string;
  /**
   * A JSON string that identifies this metadata model in the metadata tree. For the selection rule
   * format, see Selection rules in DMS Schema Conversion. Usage: You can pass this value as the
   * SelectionRules parameter to any operation that accepts selection rules, such as
   * DescribeMetadataModel, StartMetadataModelConversion, and others.
   */
  selectionRules?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metadataModelReferenceSchema: Schema<MetadataModelReference> = s.object<MetadataModelReference>(
  {
    metadataModelName: s.optional(s.string()),
    selectionRules: s.optional(s.string()),
    _keysMap: {
      metadataModelName: "MetadataModelName",
      selectionRules: "SelectionRules",
    },
  },
  { additionalProperties: s.json() },
);
