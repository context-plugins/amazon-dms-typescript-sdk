import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateEndpoint = {
  AmazonDmSv20160101CreateEndpoint: "AmazonDMSv20160101.CreateEndpoint",
} as const;
export type XAmzTargetCreateEndpoint =
  | (typeof XAmzTargetCreateEndpoint)[keyof typeof XAmzTargetCreateEndpoint]
  | (string & {});

export const xAmzTargetCreateEndpointSchema: EnumSchema<XAmzTargetCreateEndpoint> =
  s.enumOf<XAmzTargetCreateEndpoint>(XAmzTargetCreateEndpoint);
