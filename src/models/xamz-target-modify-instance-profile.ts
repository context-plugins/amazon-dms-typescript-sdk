import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetModifyInstanceProfile = {
  AmazonDmSv20160101ModifyInstanceProfile: "AmazonDMSv20160101.ModifyInstanceProfile",
} as const;
export type XAmzTargetModifyInstanceProfile =
  | (typeof XAmzTargetModifyInstanceProfile)[keyof typeof XAmzTargetModifyInstanceProfile]
  | (string & {});

export const xAmzTargetModifyInstanceProfileSchema: EnumSchema<XAmzTargetModifyInstanceProfile> =
  s.enumOf<XAmzTargetModifyInstanceProfile>(XAmzTargetModifyInstanceProfile);
