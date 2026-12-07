import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteEndpoint = {
  AmazonDmSv20160101DeleteEndpoint: "AmazonDMSv20160101.DeleteEndpoint",
} as const;
export type XAmzTargetDeleteEndpoint =
  | (typeof XAmzTargetDeleteEndpoint)[keyof typeof XAmzTargetDeleteEndpoint]
  | (string & {});

export const xAmzTargetDeleteEndpointSchema: EnumSchema<XAmzTargetDeleteEndpoint> =
  s.enumOf<XAmzTargetDeleteEndpoint>(XAmzTargetDeleteEndpoint);
