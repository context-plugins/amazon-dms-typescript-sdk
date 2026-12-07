import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type RefreshSchemasStatus = {
  /** The Amazon Resource Name (ARN) string that uniquely identifies the endpoint. */
  endpointArn?: string;
  /** The Amazon Resource Name (ARN) of the replication instance. */
  replicationInstanceArn?: string;
  /** The status of the schema. */
  status?: Status;
  /** The date the schema was last refreshed. */
  lastRefreshDate?: Date;
  /** The last failure message for the schema. */
  lastFailureMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const refreshSchemasStatusSchema: Schema<RefreshSchemasStatus> = s.object<RefreshSchemasStatus>(
  {
    endpointArn: s.optional(s.string()),
    replicationInstanceArn: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusSchema)),
    lastRefreshDate: s.optional(s.dateTime()),
    lastFailureMessage: s.optional(s.string()),
    _keysMap: {
      endpointArn: "EndpointArn",
      replicationInstanceArn: "ReplicationInstanceArn",
      status: "Status",
      lastRefreshDate: "LastRefreshDate",
      lastFailureMessage: "LastFailureMessage",
    },
  },
  { additionalProperties: s.json() },
);
