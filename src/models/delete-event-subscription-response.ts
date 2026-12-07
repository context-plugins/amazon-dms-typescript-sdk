import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventSubscriptionSchema, type EventSubscription } from "./event-subscription.js";

export type DeleteEventSubscriptionResponse = {
  eventSubscription?: EventSubscription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteEventSubscriptionResponseSchema: Schema<DeleteEventSubscriptionResponse> =
  s.object<DeleteEventSubscriptionResponse>(
    {
      eventSubscription: s.optional(s.lazy(() => eventSubscriptionSchema)),
      _keysMap: {
        eventSubscription: "EventSubscription",
      },
    },
    { additionalProperties: s.json() },
  );
