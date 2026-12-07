import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeEndpoints = {
  AmazonDmSv20160101DescribeEndpoints: "AmazonDMSv20160101.DescribeEndpoints",
} as const;
export type XAmzTargetDescribeEndpoints =
  | (typeof XAmzTargetDescribeEndpoints)[keyof typeof XAmzTargetDescribeEndpoints]
  | (string & {});

export const xAmzTargetDescribeEndpointsSchema: EnumSchema<XAmzTargetDescribeEndpoints> =
  s.enumOf<XAmzTargetDescribeEndpoints>(XAmzTargetDescribeEndpoints);
