import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeMetadataModelConversions = {
  AmazonDmSv20160101DescribeMetadataModelConversions: "AmazonDMSv20160101.DescribeMetadataModelConversions",
} as const;
export type XAmzTargetDescribeMetadataModelConversions =
  | (typeof XAmzTargetDescribeMetadataModelConversions)[keyof typeof XAmzTargetDescribeMetadataModelConversions]
  | (string & {});

export const xAmzTargetDescribeMetadataModelConversionsSchema: EnumSchema<XAmzTargetDescribeMetadataModelConversions> =
  s.enumOf<XAmzTargetDescribeMetadataModelConversions>(XAmzTargetDescribeMetadataModelConversions);
