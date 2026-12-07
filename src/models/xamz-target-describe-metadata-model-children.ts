import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeMetadataModelChildren = {
  AmazonDmSv20160101DescribeMetadataModelChildren: "AmazonDMSv20160101.DescribeMetadataModelChildren",
} as const;
export type XAmzTargetDescribeMetadataModelChildren =
  | (typeof XAmzTargetDescribeMetadataModelChildren)[keyof typeof XAmzTargetDescribeMetadataModelChildren]
  | (string & {});

export const xAmzTargetDescribeMetadataModelChildrenSchema: EnumSchema<XAmzTargetDescribeMetadataModelChildren> =
  s.enumOf<XAmzTargetDescribeMetadataModelChildren>(XAmzTargetDescribeMetadataModelChildren);
