import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { originSchema, type Origin } from "./origin.js";

export type DescribeMetadataModelMessage = {
  /**
   * A JSON string that identifies the metadata model to retrieve. For the selection rule format and
   * examples, see Selection rules in DMS Schema Conversion. Usage: Accepts source or target
   * selection rules depending on the Origin parameter. The server-name in the object locator must
   * match the corresponding data provider. Supports only explicit rule actions. Exactly one rule is
   * allowed.
   */
  selectionRules: string;
  /** The migration project name or Amazon Resource Name (ARN). */
  migrationProjectIdentifier: string;
  /**
   * Specifies whether to retrieve metadata from the source or target tree. Valid values: SOURCE |
   * TARGET
   */
  origin: Origin;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeMetadataModelMessageSchema: Schema<DescribeMetadataModelMessage> =
  s.object<DescribeMetadataModelMessage>(
    {
      selectionRules: s.string(),
      migrationProjectIdentifier: s.string(),
      origin: originSchema,
      _keysMap: {
        selectionRules: "SelectionRules",
        migrationProjectIdentifier: "MigrationProjectIdentifier",
        origin: "Origin",
      },
    },
    { additionalProperties: s.json() },
  );
