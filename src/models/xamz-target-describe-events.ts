import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeEvents = {
  AmazonDmSv20160101DescribeEvents: "AmazonDMSv20160101.DescribeEvents",
} as const;
export type XAmzTargetDescribeEvents =
  | (typeof XAmzTargetDescribeEvents)[keyof typeof XAmzTargetDescribeEvents]
  | (string & {});

export const xAmzTargetDescribeEventsSchema: EnumSchema<XAmzTargetDescribeEvents> =
  s.enumOf<XAmzTargetDescribeEvents>(XAmzTargetDescribeEvents);
