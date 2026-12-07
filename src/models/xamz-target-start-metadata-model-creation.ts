import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartMetadataModelCreation = {
  AmazonDmSv20160101StartMetadataModelCreation: "AmazonDMSv20160101.StartMetadataModelCreation",
} as const;
export type XAmzTargetStartMetadataModelCreation =
  | (typeof XAmzTargetStartMetadataModelCreation)[keyof typeof XAmzTargetStartMetadataModelCreation]
  | (string & {});

export const xAmzTargetStartMetadataModelCreationSchema: EnumSchema<XAmzTargetStartMetadataModelCreation> =
  s.enumOf<XAmzTargetStartMetadataModelCreation>(XAmzTargetStartMetadataModelCreation);
