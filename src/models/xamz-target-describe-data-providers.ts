import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeDataProviders = {
  AmazonDmSv20160101DescribeDataProviders: "AmazonDMSv20160101.DescribeDataProviders",
} as const;
export type XAmzTargetDescribeDataProviders =
  | (typeof XAmzTargetDescribeDataProviders)[keyof typeof XAmzTargetDescribeDataProviders]
  | (string & {});

export const xAmzTargetDescribeDataProvidersSchema: EnumSchema<XAmzTargetDescribeDataProviders> =
  s.enumOf<XAmzTargetDescribeDataProviders>(XAmzTargetDescribeDataProviders);
