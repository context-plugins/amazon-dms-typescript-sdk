import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteEventSubscriptionMessage = {
  /** The name of the DMS event notification subscription to be deleted. */
  subscriptionName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteEventSubscriptionMessageSchema: Schema<DeleteEventSubscriptionMessage> =
  s.object<DeleteEventSubscriptionMessage>(
    {
      subscriptionName: s.string(),
      _keysMap: {
        subscriptionName: "SubscriptionName",
      },
    },
    { additionalProperties: s.json() },
  );
