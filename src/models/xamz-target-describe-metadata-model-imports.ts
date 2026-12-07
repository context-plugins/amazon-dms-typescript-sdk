import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeMetadataModelImports = {
  AmazonDmSv20160101DescribeMetadataModelImports: "AmazonDMSv20160101.DescribeMetadataModelImports",
} as const;
export type XAmzTargetDescribeMetadataModelImports =
  | (typeof XAmzTargetDescribeMetadataModelImports)[keyof typeof XAmzTargetDescribeMetadataModelImports]
  | (string & {});

export const xAmzTargetDescribeMetadataModelImportsSchema: EnumSchema<XAmzTargetDescribeMetadataModelImports> =
  s.enumOf<XAmzTargetDescribeMetadataModelImports>(XAmzTargetDescribeMetadataModelImports);
