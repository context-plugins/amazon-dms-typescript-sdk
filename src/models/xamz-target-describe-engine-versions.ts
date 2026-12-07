import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeEngineVersions = {
  AmazonDmSv20160101DescribeEngineVersions: "AmazonDMSv20160101.DescribeEngineVersions",
} as const;
export type XAmzTargetDescribeEngineVersions =
  | (typeof XAmzTargetDescribeEngineVersions)[keyof typeof XAmzTargetDescribeEngineVersions]
  | (string & {});

export const xAmzTargetDescribeEngineVersionsSchema: EnumSchema<XAmzTargetDescribeEngineVersions> =
  s.enumOf<XAmzTargetDescribeEngineVersions>(XAmzTargetDescribeEngineVersions);
