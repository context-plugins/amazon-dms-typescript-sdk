import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TestConnectionMessage = {
  /** The Amazon Resource Name (ARN) of the replication instance. */
  replicationInstanceArn: string;
  /** The Amazon Resource Name (ARN) string that uniquely identifies the endpoint. */
  endpointArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const testConnectionMessageSchema: Schema<TestConnectionMessage> = s.object<TestConnectionMessage>(
  {
    replicationInstanceArn: s.string(),
    endpointArn: s.string(),
    _keysMap: {
      replicationInstanceArn: "ReplicationInstanceArn",
      endpointArn: "EndpointArn",
    },
  },
  { additionalProperties: s.json() },
);
