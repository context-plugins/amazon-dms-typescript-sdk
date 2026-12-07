import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { originSchema, type Origin } from "./origin.js";

export type DescribeMetadataModelChildrenMessage = {
  /**
   * A JSON string that identifies the metadata model whose children to retrieve. For the selection
   * rule format and examples, see Selection rules in DMS Schema Conversion. Usage: Accepts source
   * or target selection rules depending on the Origin parameter. The server-name in the object
   * locator must match the corresponding data provider. Supports only explicit rule actions.
   * Exactly one rule is allowed.
   */
  selectionRules: string;
  /** The migration project name or Amazon Resource Name (ARN). */
  migrationProjectIdentifier: string;
  /**
   * Specifies whether to retrieve metadata from the source or target tree. Valid values: SOURCE |
   * TARGET
   */
  origin: Origin;
  /**
   * Specifies the unique pagination token that indicates where the next page should start. If this
   * parameter is specified, the response includes only records beyond the marker, up to the value
   * specified by MaxRecords.
   */
  marker?: string;
  /**
   * The maximum number of metadata model children to include in the response. If more items exist
   * than the specified MaxRecords value, a marker is included in the response so that the remaining
   * results can be retrieved.
   */
  maxRecords?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeMetadataModelChildrenMessageSchema: Schema<DescribeMetadataModelChildrenMessage> =
  s.object<DescribeMetadataModelChildrenMessage>(
    {
      selectionRules: s.string(),
      migrationProjectIdentifier: s.string(),
      origin: originSchema,
      marker: s.optional(s.string()),
      maxRecords: s.optional(s.int()),
      _keysMap: {
        selectionRules: "SelectionRules",
        migrationProjectIdentifier: "MigrationProjectIdentifier",
        origin: "Origin",
        marker: "Marker",
        maxRecords: "MaxRecords",
      },
    },
    { additionalProperties: s.json() },
  );
