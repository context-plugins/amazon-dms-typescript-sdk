import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteEndpointMessage = {
  /** The Amazon Resource Name (ARN) string that uniquely identifies the endpoint. */
  endpointArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteEndpointMessageSchema: Schema<DeleteEndpointMessage> = s.object<DeleteEndpointMessage>(
  {
    endpointArn: s.string(),
    _keysMap: {
      endpointArn: "EndpointArn",
    },
  },
  { additionalProperties: s.json() },
);
