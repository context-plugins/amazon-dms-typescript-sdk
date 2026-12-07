import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRefreshSchemas = {
  AmazonDmSv20160101RefreshSchemas: "AmazonDMSv20160101.RefreshSchemas",
} as const;
export type XAmzTargetRefreshSchemas =
  | (typeof XAmzTargetRefreshSchemas)[keyof typeof XAmzTargetRefreshSchemas]
  | (string & {});

export const xAmzTargetRefreshSchemasSchema: EnumSchema<XAmzTargetRefreshSchemas> =
  s.enumOf<XAmzTargetRefreshSchemas>(XAmzTargetRefreshSchemas);
