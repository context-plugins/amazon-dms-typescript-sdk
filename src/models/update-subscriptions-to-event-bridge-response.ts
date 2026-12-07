import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateSubscriptionsToEventBridgeResponse = {
  /**
   * A string that indicates how many event subscriptions were migrated and how many remain to be
   * migrated.
   */
  result?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateSubscriptionsToEventBridgeResponseSchema: Schema<UpdateSubscriptionsToEventBridgeResponse> =
  s.object<UpdateSubscriptionsToEventBridgeResponse>(
    {
      result: s.optional(s.string()),
      _keysMap: {
        result: "Result",
      },
    },
    { additionalProperties: s.json() },
  );
