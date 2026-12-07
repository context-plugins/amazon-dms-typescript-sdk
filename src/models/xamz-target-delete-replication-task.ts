import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteReplicationTask = {
  AmazonDmSv20160101DeleteReplicationTask: "AmazonDMSv20160101.DeleteReplicationTask",
} as const;
export type XAmzTargetDeleteReplicationTask =
  | (typeof XAmzTargetDeleteReplicationTask)[keyof typeof XAmzTargetDeleteReplicationTask]
  | (string & {});

export const xAmzTargetDeleteReplicationTaskSchema: EnumSchema<XAmzTargetDeleteReplicationTask> =
  s.enumOf<XAmzTargetDeleteReplicationTask>(XAmzTargetDeleteReplicationTask);
