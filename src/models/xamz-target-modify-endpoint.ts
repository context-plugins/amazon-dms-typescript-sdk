import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetModifyEndpoint = {
  AmazonDmSv20160101ModifyEndpoint: "AmazonDMSv20160101.ModifyEndpoint",
} as const;
export type XAmzTargetModifyEndpoint =
  | (typeof XAmzTargetModifyEndpoint)[keyof typeof XAmzTargetModifyEndpoint]
  | (string & {});

export const xAmzTargetModifyEndpointSchema: EnumSchema<XAmzTargetModifyEndpoint> =
  s.enumOf<XAmzTargetModifyEndpoint>(XAmzTargetModifyEndpoint);
