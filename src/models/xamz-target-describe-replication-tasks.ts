import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeReplicationTasks = {
  AmazonDmSv20160101DescribeReplicationTasks: "AmazonDMSv20160101.DescribeReplicationTasks",
} as const;
export type XAmzTargetDescribeReplicationTasks =
  | (typeof XAmzTargetDescribeReplicationTasks)[keyof typeof XAmzTargetDescribeReplicationTasks]
  | (string & {});

export const xAmzTargetDescribeReplicationTasksSchema: EnumSchema<XAmzTargetDescribeReplicationTasks> =
  s.enumOf<XAmzTargetDescribeReplicationTasks>(XAmzTargetDescribeReplicationTasks);
