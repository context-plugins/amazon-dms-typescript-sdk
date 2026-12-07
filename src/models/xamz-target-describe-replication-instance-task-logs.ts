import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeReplicationInstanceTaskLogs = {
  AmazonDmSv20160101DescribeReplicationInstanceTaskLogs:
    "AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs",
} as const;
export type XAmzTargetDescribeReplicationInstanceTaskLogs =
  | (typeof XAmzTargetDescribeReplicationInstanceTaskLogs)[keyof typeof XAmzTargetDescribeReplicationInstanceTaskLogs]
  | (string & {});

export const xAmzTargetDescribeReplicationInstanceTaskLogsSchema: EnumSchema<XAmzTargetDescribeReplicationInstanceTaskLogs> =
  s.enumOf<XAmzTargetDescribeReplicationInstanceTaskLogs>(XAmzTargetDescribeReplicationInstanceTaskLogs);
