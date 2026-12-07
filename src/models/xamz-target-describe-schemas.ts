import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeSchemas = {
  AmazonDmSv20160101DescribeSchemas: "AmazonDMSv20160101.DescribeSchemas",
} as const;
export type XAmzTargetDescribeSchemas =
  | (typeof XAmzTargetDescribeSchemas)[keyof typeof XAmzTargetDescribeSchemas]
  | (string & {});

export const xAmzTargetDescribeSchemasSchema: EnumSchema<XAmzTargetDescribeSchemas> =
  s.enumOf<XAmzTargetDescribeSchemas>(XAmzTargetDescribeSchemas);
