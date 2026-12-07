import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateReplicationTask = {
  AmazonDmSv20160101CreateReplicationTask: "AmazonDMSv20160101.CreateReplicationTask",
} as const;
export type XAmzTargetCreateReplicationTask =
  | (typeof XAmzTargetCreateReplicationTask)[keyof typeof XAmzTargetCreateReplicationTask]
  | (string & {});

export const xAmzTargetCreateReplicationTaskSchema: EnumSchema<XAmzTargetCreateReplicationTask> =
  s.enumOf<XAmzTargetCreateReplicationTask>(XAmzTargetCreateReplicationTask);
