import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteInstanceProfile = {
  AmazonDmSv20160101DeleteInstanceProfile: "AmazonDMSv20160101.DeleteInstanceProfile",
} as const;
export type XAmzTargetDeleteInstanceProfile =
  | (typeof XAmzTargetDeleteInstanceProfile)[keyof typeof XAmzTargetDeleteInstanceProfile]
  | (string & {});

export const xAmzTargetDeleteInstanceProfileSchema: EnumSchema<XAmzTargetDeleteInstanceProfile> =
  s.enumOf<XAmzTargetDeleteInstanceProfile>(XAmzTargetDeleteInstanceProfile);
