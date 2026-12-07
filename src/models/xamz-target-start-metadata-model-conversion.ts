import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartMetadataModelConversion = {
  AmazonDmSv20160101StartMetadataModelConversion: "AmazonDMSv20160101.StartMetadataModelConversion",
} as const;
export type XAmzTargetStartMetadataModelConversion =
  | (typeof XAmzTargetStartMetadataModelConversion)[keyof typeof XAmzTargetStartMetadataModelConversion]
  | (string & {});

export const xAmzTargetStartMetadataModelConversionSchema: EnumSchema<XAmzTargetStartMetadataModelConversion> =
  s.enumOf<XAmzTargetStartMetadataModelConversion>(XAmzTargetStartMetadataModelConversion);
