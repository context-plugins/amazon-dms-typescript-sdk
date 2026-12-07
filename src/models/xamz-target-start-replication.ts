import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartReplication = {
  AmazonDmSv20160101StartReplication: "AmazonDMSv20160101.StartReplication",
} as const;
export type XAmzTargetStartReplication =
  | (typeof XAmzTargetStartReplication)[keyof typeof XAmzTargetStartReplication]
  | (string & {});

export const xAmzTargetStartReplicationSchema: EnumSchema<XAmzTargetStartReplication> =
  s.enumOf<XAmzTargetStartReplication>(XAmzTargetStartReplication);
