import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetModifyConversionConfiguration = {
  AmazonDmSv20160101ModifyConversionConfiguration: "AmazonDMSv20160101.ModifyConversionConfiguration",
} as const;
export type XAmzTargetModifyConversionConfiguration =
  | (typeof XAmzTargetModifyConversionConfiguration)[keyof typeof XAmzTargetModifyConversionConfiguration]
  | (string & {});

export const xAmzTargetModifyConversionConfigurationSchema: EnumSchema<XAmzTargetModifyConversionConfiguration> =
  s.enumOf<XAmzTargetModifyConversionConfiguration>(XAmzTargetModifyConversionConfiguration);
