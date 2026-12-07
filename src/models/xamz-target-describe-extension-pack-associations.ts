import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeExtensionPackAssociations = {
  AmazonDmSv20160101DescribeExtensionPackAssociations: "AmazonDMSv20160101.DescribeExtensionPackAssociations",
} as const;
export type XAmzTargetDescribeExtensionPackAssociations =
  | (typeof XAmzTargetDescribeExtensionPackAssociations)[keyof typeof XAmzTargetDescribeExtensionPackAssociations]
  | (string & {});

export const xAmzTargetDescribeExtensionPackAssociationsSchema: EnumSchema<XAmzTargetDescribeExtensionPackAssociations> =
  s.enumOf<XAmzTargetDescribeExtensionPackAssociations>(XAmzTargetDescribeExtensionPackAssociations);
