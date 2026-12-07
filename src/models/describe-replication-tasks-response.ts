import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { replicationTaskSchema, type ReplicationTask } from "./replication-task.js";

export type DescribeReplicationTasksResponse = {
  /**
   * An optional pagination token provided by a previous request. If this parameter is specified,
   * the response includes only records beyond the marker, up to the value specified by MaxRecords.
   */
  marker?: string;
  /** A description of the replication tasks. */
  replicationTasks?: ReplicationTask[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeReplicationTasksResponseSchema: Schema<DescribeReplicationTasksResponse> =
  s.object<DescribeReplicationTasksResponse>(
    {
      marker: s.optional(s.string()),
      replicationTasks: s.optional(s.array(s.lazy(() => replicationTaskSchema))),
      _keysMap: {
        marker: "Marker",
        replicationTasks: "ReplicationTasks",
      },
    },
    { additionalProperties: s.json() },
  );
