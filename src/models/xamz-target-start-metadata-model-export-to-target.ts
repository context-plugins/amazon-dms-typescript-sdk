import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartMetadataModelExportToTarget = {
  AmazonDmSv20160101StartMetadataModelExportToTarget: "AmazonDMSv20160101.StartMetadataModelExportToTarget",
} as const;
export type XAmzTargetStartMetadataModelExportToTarget =
  | (typeof XAmzTargetStartMetadataModelExportToTarget)[keyof typeof XAmzTargetStartMetadataModelExportToTarget]
  | (string & {});

export const xAmzTargetStartMetadataModelExportToTargetSchema: EnumSchema<XAmzTargetStartMetadataModelExportToTarget> =
  s.enumOf<XAmzTargetStartMetadataModelExportToTarget>(XAmzTargetStartMetadataModelExportToTarget);
