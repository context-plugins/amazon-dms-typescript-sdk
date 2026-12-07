import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeEndpointSettings = {
  AmazonDmSv20160101DescribeEndpointSettings: "AmazonDMSv20160101.DescribeEndpointSettings",
} as const;
export type XAmzTargetDescribeEndpointSettings =
  | (typeof XAmzTargetDescribeEndpointSettings)[keyof typeof XAmzTargetDescribeEndpointSettings]
  | (string & {});

export const xAmzTargetDescribeEndpointSettingsSchema: EnumSchema<XAmzTargetDescribeEndpointSettings> =
  s.enumOf<XAmzTargetDescribeEndpointSettings>(XAmzTargetDescribeEndpointSettings);
