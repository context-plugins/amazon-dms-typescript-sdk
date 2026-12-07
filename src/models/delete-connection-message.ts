import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteConnectionMessage = {
  /** The Amazon Resource Name (ARN) string that uniquely identifies the endpoint. */
  endpointArn: string;
  /** The Amazon Resource Name (ARN) of the replication instance. */
  replicationInstanceArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteConnectionMessageSchema: Schema<DeleteConnectionMessage> =
  s.object<DeleteConnectionMessage>(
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
