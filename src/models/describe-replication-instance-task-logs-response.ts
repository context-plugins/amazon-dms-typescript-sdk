import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  replicationInstanceTaskLogSchema,
  type ReplicationInstanceTaskLog,
} from "./replication-instance-task-log.js";

export type DescribeReplicationInstanceTaskLogsResponse = {
  /** The Amazon Resource Name (ARN) of the replication instance. */
  replicationInstanceArn?: string;
  /**
   * An array of replication task log metadata. Each member of the array contains the replication
   * task name, ARN, and task log size (in bytes).
   */
  replicationInstanceTaskLogs?: ReplicationInstanceTaskLog[];
  /**
   * An optional pagination token provided by a previous request. If this parameter is specified,
   * the response includes only records beyond the marker, up to the value specified by MaxRecords.
   */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeReplicationInstanceTaskLogsResponseSchema: Schema<DescribeReplicationInstanceTaskLogsResponse> =
  s.object<DescribeReplicationInstanceTaskLogsResponse>(
    {
      replicationInstanceArn: s.optional(s.string()),
      replicationInstanceTaskLogs: s.optional(s.array(s.lazy(() => replicationInstanceTaskLogSchema))),
      marker: s.optional(s.string()),
      _keysMap: {
        replicationInstanceArn: "ReplicationInstanceArn",
        replicationInstanceTaskLogs: "ReplicationInstanceTaskLogs",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
