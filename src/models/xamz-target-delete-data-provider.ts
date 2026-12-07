import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteDataProvider = {
  AmazonDmSv20160101DeleteDataProvider: "AmazonDMSv20160101.DeleteDataProvider",
} as const;
export type XAmzTargetDeleteDataProvider =
  | (typeof XAmzTargetDeleteDataProvider)[keyof typeof XAmzTargetDeleteDataProvider]
  | (string & {});

export const xAmzTargetDeleteDataProviderSchema: EnumSchema<XAmzTargetDeleteDataProvider> =
  s.enumOf<XAmzTargetDeleteDataProvider>(XAmzTargetDeleteDataProvider);
