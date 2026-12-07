import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetMoveReplicationTask = {
  AmazonDmSv20160101MoveReplicationTask: "AmazonDMSv20160101.MoveReplicationTask",
} as const;
export type XAmzTargetMoveReplicationTask =
  | (typeof XAmzTargetMoveReplicationTask)[keyof typeof XAmzTargetMoveReplicationTask]
  | (string & {});

export const xAmzTargetMoveReplicationTaskSchema: EnumSchema<XAmzTargetMoveReplicationTask> =
  s.enumOf<XAmzTargetMoveReplicationTask>(XAmzTargetMoveReplicationTask);
