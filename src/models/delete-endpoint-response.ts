import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { endpointSchema, type Endpoint } from "./endpoint.js";

export type DeleteEndpointResponse = {
  endpoint?: Endpoint;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteEndpointResponseSchema: Schema<DeleteEndpointResponse> = s.object<DeleteEndpointResponse>(
  {
    endpoint: s.optional(s.lazy(() => endpointSchema)),
    _keysMap: {
      endpoint: "Endpoint",
    },
  },
  { additionalProperties: s.json() },
);
