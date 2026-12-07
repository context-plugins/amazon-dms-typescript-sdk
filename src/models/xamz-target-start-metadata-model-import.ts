import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartMetadataModelImport = {
  AmazonDmSv20160101StartMetadataModelImport: "AmazonDMSv20160101.StartMetadataModelImport",
} as const;
export type XAmzTargetStartMetadataModelImport =
  | (typeof XAmzTargetStartMetadataModelImport)[keyof typeof XAmzTargetStartMetadataModelImport]
  | (string & {});

export const xAmzTargetStartMetadataModelImportSchema: EnumSchema<XAmzTargetStartMetadataModelImport> =
  s.enumOf<XAmzTargetStartMetadataModelImport>(XAmzTargetStartMetadataModelImport);
