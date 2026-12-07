import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetGetTargetSelectionRules = {
  AmazonDmSv20160101GetTargetSelectionRules: "AmazonDMSv20160101.GetTargetSelectionRules",
} as const;
export type XAmzTargetGetTargetSelectionRules =
  | (typeof XAmzTargetGetTargetSelectionRules)[keyof typeof XAmzTargetGetTargetSelectionRules]
  | (string & {});

export const xAmzTargetGetTargetSelectionRulesSchema: EnumSchema<XAmzTargetGetTargetSelectionRules> =
  s.enumOf<XAmzTargetGetTargetSelectionRules>(XAmzTargetGetTargetSelectionRules);
