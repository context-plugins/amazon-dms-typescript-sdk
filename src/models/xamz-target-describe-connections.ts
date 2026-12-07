import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeConnections = {
  AmazonDmSv20160101DescribeConnections: "AmazonDMSv20160101.DescribeConnections",
} as const;
export type XAmzTargetDescribeConnections =
  | (typeof XAmzTargetDescribeConnections)[keyof typeof XAmzTargetDescribeConnections]
  | (string & {});

export const xAmzTargetDescribeConnectionsSchema: EnumSchema<XAmzTargetDescribeConnections> =
  s.enumOf<XAmzTargetDescribeConnections>(XAmzTargetDescribeConnections);
