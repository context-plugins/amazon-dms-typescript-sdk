import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeMetadataModelCreations = {
  AmazonDmSv20160101DescribeMetadataModelCreations: "AmazonDMSv20160101.DescribeMetadataModelCreations",
} as const;
export type XAmzTargetDescribeMetadataModelCreations =
  | (typeof XAmzTargetDescribeMetadataModelCreations)[keyof typeof XAmzTargetDescribeMetadataModelCreations]
  | (string & {});

export const xAmzTargetDescribeMetadataModelCreationsSchema: EnumSchema<XAmzTargetDescribeMetadataModelCreations> =
  s.enumOf<XAmzTargetDescribeMetadataModelCreations>(XAmzTargetDescribeMetadataModelCreations);
