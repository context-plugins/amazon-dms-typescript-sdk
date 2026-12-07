import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RefreshSchemasMessage = {
  /** The Amazon Resource Name (ARN) string that uniquely identifies the endpoint. */
  endpointArn: string;
  /** The Amazon Resource Name (ARN) of the replication instance. */
  replicationInstanceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const refreshSchemasMessageSchema: Schema<RefreshSchemasMessage> = s.object<RefreshSchemasMessage>(
  {
    endpointArn: s.string(),
    replicationInstanceArn: s.string(),
    _keysMap: {
      endpointArn: "EndpointArn",
      replicationInstanceArn: "ReplicationInstanceArn",
    },
  },
  { additionalProperties: s.json() },
);
