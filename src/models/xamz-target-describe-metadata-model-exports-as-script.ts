import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeMetadataModelExportsAsScript = {
  AmazonDmSv20160101DescribeMetadataModelExportsAsScript:
    "AmazonDMSv20160101.DescribeMetadataModelExportsAsScript",
} as const;
export type XAmzTargetDescribeMetadataModelExportsAsScript =
  | (typeof XAmzTargetDescribeMetadataModelExportsAsScript)[keyof typeof XAmzTargetDescribeMetadataModelExportsAsScript]
  | (string & {});

export const xAmzTargetDescribeMetadataModelExportsAsScriptSchema: EnumSchema<XAmzTargetDescribeMetadataModelExportsAsScript> =
  s.enumOf<XAmzTargetDescribeMetadataModelExportsAsScript>(XAmzTargetDescribeMetadataModelExportsAsScript);
