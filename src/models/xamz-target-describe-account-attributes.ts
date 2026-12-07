import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeAccountAttributes = {
  AmazonDmSv20160101DescribeAccountAttributes: "AmazonDMSv20160101.DescribeAccountAttributes",
} as const;
export type XAmzTargetDescribeAccountAttributes =
  | (typeof XAmzTargetDescribeAccountAttributes)[keyof typeof XAmzTargetDescribeAccountAttributes]
  | (string & {});

export const xAmzTargetDescribeAccountAttributesSchema: EnumSchema<XAmzTargetDescribeAccountAttributes> =
  s.enumOf<XAmzTargetDescribeAccountAttributes>(XAmzTargetDescribeAccountAttributes);
