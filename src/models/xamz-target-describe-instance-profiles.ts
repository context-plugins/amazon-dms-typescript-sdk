import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeInstanceProfiles = {
  AmazonDmSv20160101DescribeInstanceProfiles: "AmazonDMSv20160101.DescribeInstanceProfiles",
} as const;
export type XAmzTargetDescribeInstanceProfiles =
  | (typeof XAmzTargetDescribeInstanceProfiles)[keyof typeof XAmzTargetDescribeInstanceProfiles]
  | (string & {});

export const xAmzTargetDescribeInstanceProfilesSchema: EnumSchema<XAmzTargetDescribeInstanceProfiles> =
  s.enumOf<XAmzTargetDescribeInstanceProfiles>(XAmzTargetDescribeInstanceProfiles);
