import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStopReplication = {
  AmazonDmSv20160101StopReplication: "AmazonDMSv20160101.StopReplication",
} as const;
export type XAmzTargetStopReplication =
  | (typeof XAmzTargetStopReplication)[keyof typeof XAmzTargetStopReplication]
  | (string & {});

export const xAmzTargetStopReplicationSchema: EnumSchema<XAmzTargetStopReplication> =
  s.enumOf<XAmzTargetStopReplication>(XAmzTargetStopReplication);
