import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeMetadataModel = {
  AmazonDmSv20160101DescribeMetadataModel: "AmazonDMSv20160101.DescribeMetadataModel",
} as const;
export type XAmzTargetDescribeMetadataModel =
  | (typeof XAmzTargetDescribeMetadataModel)[keyof typeof XAmzTargetDescribeMetadataModel]
  | (string & {});

export const xAmzTargetDescribeMetadataModelSchema: EnumSchema<XAmzTargetDescribeMetadataModel> =
  s.enumOf<XAmzTargetDescribeMetadataModel>(XAmzTargetDescribeMetadataModel);
