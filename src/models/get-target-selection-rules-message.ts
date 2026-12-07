import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetTargetSelectionRulesMessage = {
  /** The migration project name or Amazon Resource Name (ARN). */
  migrationProjectIdentifier: string;
  /**
   * A JSON string that contains the source selection rules to convert into their target
   * counterparts. For the selection rule format and examples, see Selection rules in DMS Schema
   * Conversion. Usage: Accepts only source selection rules, where server-name in the object locator
   * matches the source data provider. Supports only explicit rule actions. Does not support
   * category-name in the object locator. Up to 10 rules are allowed.
   */
  selectionRules: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTargetSelectionRulesMessageSchema: Schema<GetTargetSelectionRulesMessage> =
  s.object<GetTargetSelectionRulesMessage>(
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
