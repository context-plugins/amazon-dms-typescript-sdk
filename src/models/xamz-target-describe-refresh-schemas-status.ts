import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeRefreshSchemasStatus = {
  AmazonDmSv20160101DescribeRefreshSchemasStatus: "AmazonDMSv20160101.DescribeRefreshSchemasStatus",
} as const;
export type XAmzTargetDescribeRefreshSchemasStatus =
  | (typeof XAmzTargetDescribeRefreshSchemasStatus)[keyof typeof XAmzTargetDescribeRefreshSchemasStatus]
  | (string & {});

export const xAmzTargetDescribeRefreshSchemasStatusSchema: EnumSchema<XAmzTargetDescribeRefreshSchemasStatus> =
  s.enumOf<XAmzTargetDescribeRefreshSchemasStatus>(XAmzTargetDescribeRefreshSchemasStatus);
