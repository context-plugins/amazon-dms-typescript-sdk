import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeMetadataModelExportsToTarget = {
  AmazonDmSv20160101DescribeMetadataModelExportsToTarget:
    "AmazonDMSv20160101.DescribeMetadataModelExportsToTarget",
} as const;
export type XAmzTargetDescribeMetadataModelExportsToTarget =
  | (typeof XAmzTargetDescribeMetadataModelExportsToTarget)[keyof typeof XAmzTargetDescribeMetadataModelExportsToTarget]
  | (string & {});

export const xAmzTargetDescribeMetadataModelExportsToTargetSchema: EnumSchema<XAmzTargetDescribeMetadataModelExportsToTarget> =
  s.enumOf<XAmzTargetDescribeMetadataModelExportsToTarget>(XAmzTargetDescribeMetadataModelExportsToTarget);
