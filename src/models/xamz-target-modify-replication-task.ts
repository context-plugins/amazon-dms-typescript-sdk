import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetModifyReplicationTask = {
  AmazonDmSv20160101ModifyReplicationTask: "AmazonDMSv20160101.ModifyReplicationTask",
} as const;
export type XAmzTargetModifyReplicationTask =
  | (typeof XAmzTargetModifyReplicationTask)[keyof typeof XAmzTargetModifyReplicationTask]
  | (string & {});

export const xAmzTargetModifyReplicationTaskSchema: EnumSchema<XAmzTargetModifyReplicationTask> =
  s.enumOf<XAmzTargetModifyReplicationTask>(XAmzTargetModifyReplicationTask);
