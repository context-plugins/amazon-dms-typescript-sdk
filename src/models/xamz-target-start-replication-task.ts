import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartReplicationTask = {
  AmazonDmSv20160101StartReplicationTask: "AmazonDMSv20160101.StartReplicationTask",
} as const;
export type XAmzTargetStartReplicationTask =
  | (typeof XAmzTargetStartReplicationTask)[keyof typeof XAmzTargetStartReplicationTask]
  | (string & {});

export const xAmzTargetStartReplicationTaskSchema: EnumSchema<XAmzTargetStartReplicationTask> =
  s.enumOf<XAmzTargetStartReplicationTask>(XAmzTargetStartReplicationTask);
