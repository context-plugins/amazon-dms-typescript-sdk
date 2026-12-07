import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetTargetSelectionRulesResponse = {
  /** The JSON string representing the counterpart selection rules in the target. */
  targetSelectionRules?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getTargetSelectionRulesResponseSchema: Schema<GetTargetSelectionRulesResponse> =
  s.object<GetTargetSelectionRulesResponse>(
    {
      targetSelectionRules: s.optional(s.string()),
      _keysMap: {
        targetSelectionRules: "TargetSelectionRules",
      },
    },
    { additionalProperties: s.json() },
  );
