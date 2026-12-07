import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeConversionConfiguration = {
  AmazonDmSv20160101DescribeConversionConfiguration: "AmazonDMSv20160101.DescribeConversionConfiguration",
} as const;
export type XAmzTargetDescribeConversionConfiguration =
  | (typeof XAmzTargetDescribeConversionConfiguration)[keyof typeof XAmzTargetDescribeConversionConfiguration]
  | (string & {});

export const xAmzTargetDescribeConversionConfigurationSchema: EnumSchema<XAmzTargetDescribeConversionConfiguration> =
  s.enumOf<XAmzTargetDescribeConversionConfiguration>(XAmzTargetDescribeConversionConfiguration);
