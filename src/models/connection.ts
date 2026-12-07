import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Connection = {
  /** The ARN of the replication instance. */
  replicationInstanceArn?: string;
  /** The ARN string that uniquely identifies the endpoint. */
  endpointArn?: string;
  /**
   * The connection status. This parameter can return one of the following values: "successful"
   * "testing" "failed" "deleting"
   */
  status?: string;
  /** The error message when the connection last failed. */
  lastFailureMessage?: string;
  /**
   * The identifier of the endpoint. Identifiers must begin with a letter and must contain only
   * ASCII letters, digits, and hyphens. They can't end with a hyphen or contain two consecutive
   * hyphens.
   */
  endpointIdentifier?: string;
  /** The replication instance identifier. This parameter is stored as a lowercase string. */
  replicationInstanceIdentifier?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectionSchema: Schema<Connection> = s.object<Connection>(
  {
    replicationInstanceArn: s.optional(s.string()),
    endpointArn: s.optional(s.string()),
    status: s.optional(s.string()),
    lastFailureMessage: s.optional(s.string()),
    endpointIdentifier: s.optional(s.string()),
    replicationInstanceIdentifier: s.optional(s.string()),
    _keysMap: {
      replicationInstanceArn: "ReplicationInstanceArn",
      endpointArn: "EndpointArn",
      status: "Status",
      lastFailureMessage: "LastFailureMessage",
      endpointIdentifier: "EndpointIdentifier",
      replicationInstanceIdentifier: "ReplicationInstanceIdentifier",
    },
  },
  { additionalProperties: s.json() },
);
