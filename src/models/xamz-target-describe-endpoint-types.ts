import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeEndpointTypes = {
  AmazonDmSv20160101DescribeEndpointTypes: "AmazonDMSv20160101.DescribeEndpointTypes",
} as const;
export type XAmzTargetDescribeEndpointTypes =
  | (typeof XAmzTargetDescribeEndpointTypes)[keyof typeof XAmzTargetDescribeEndpointTypes]
  | (string & {});

export const xAmzTargetDescribeEndpointTypesSchema: EnumSchema<XAmzTargetDescribeEndpointTypes> =
  s.enumOf<XAmzTargetDescribeEndpointTypes>(XAmzTargetDescribeEndpointTypes);
