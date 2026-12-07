import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStopReplicationTask = {
  AmazonDmSv20160101StopReplicationTask: "AmazonDMSv20160101.StopReplicationTask",
} as const;
export type XAmzTargetStopReplicationTask =
  | (typeof XAmzTargetStopReplicationTask)[keyof typeof XAmzTargetStopReplicationTask]
  | (string & {});

export const xAmzTargetStopReplicationTaskSchema: EnumSchema<XAmzTargetStopReplicationTask> =
  s.enumOf<XAmzTargetStopReplicationTask>(XAmzTargetStopReplicationTask);
