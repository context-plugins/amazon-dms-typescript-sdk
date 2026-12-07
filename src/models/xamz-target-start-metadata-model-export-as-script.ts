import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartMetadataModelExportAsScript = {
  AmazonDmSv20160101StartMetadataModelExportAsScript: "AmazonDMSv20160101.StartMetadataModelExportAsScript",
} as const;
export type XAmzTargetStartMetadataModelExportAsScript =
  | (typeof XAmzTargetStartMetadataModelExportAsScript)[keyof typeof XAmzTargetStartMetadataModelExportAsScript]
  | (string & {});

export const xAmzTargetStartMetadataModelExportAsScriptSchema: EnumSchema<XAmzTargetStartMetadataModelExportAsScript> =
  s.enumOf<XAmzTargetStartMetadataModelExportAsScript>(XAmzTargetStartMetadataModelExportAsScript);
