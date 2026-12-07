import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeEventCategories = {
  AmazonDmSv20160101DescribeEventCategories: "AmazonDMSv20160101.DescribeEventCategories",
} as const;
export type XAmzTargetDescribeEventCategories =
  | (typeof XAmzTargetDescribeEventCategories)[keyof typeof XAmzTargetDescribeEventCategories]
  | (string & {});

export const xAmzTargetDescribeEventCategoriesSchema: EnumSchema<XAmzTargetDescribeEventCategories> =
  s.enumOf<XAmzTargetDescribeEventCategories>(XAmzTargetDescribeEventCategories);
