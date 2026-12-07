import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetModifyDataProvider = {
  AmazonDmSv20160101ModifyDataProvider: "AmazonDMSv20160101.ModifyDataProvider",
} as const;
export type XAmzTargetModifyDataProvider =
  | (typeof XAmzTargetModifyDataProvider)[keyof typeof XAmzTargetModifyDataProvider]
  | (string & {});

export const xAmzTargetModifyDataProviderSchema: EnumSchema<XAmzTargetModifyDataProvider> =
  s.enumOf<XAmzTargetModifyDataProvider>(XAmzTargetModifyDataProvider);
