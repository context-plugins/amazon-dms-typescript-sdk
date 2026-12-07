import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeEventSubscriptions = {
  AmazonDmSv20160101DescribeEventSubscriptions: "AmazonDMSv20160101.DescribeEventSubscriptions",
} as const;
export type XAmzTargetDescribeEventSubscriptions =
  | (typeof XAmzTargetDescribeEventSubscriptions)[keyof typeof XAmzTargetDescribeEventSubscriptions]
  | (string & {});

export const xAmzTargetDescribeEventSubscriptionsSchema: EnumSchema<XAmzTargetDescribeEventSubscriptions> =
  s.enumOf<XAmzTargetDescribeEventSubscriptions>(XAmzTargetDescribeEventSubscriptions);
