import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateSubscriptionsToEventBridgeMessage = {
  /**
   * When set to true, this operation migrates DMS subscriptions for Amazon SNS notifications no
   * matter what your replication instance version is. If not set or set to false, this operation
   * runs only when all your replication instances are from DMS version 3.4.5 or higher.
   */
  forceMove?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateSubscriptionsToEventBridgeMessageSchema: Schema<UpdateSubscriptionsToEventBridgeMessage> =
  s.object<UpdateSubscriptionsToEventBridgeMessage>(
    {
      forceMove: s.optional(s.boolean()),
      _keysMap: {
        forceMove: "ForceMove",
      },
    },
    { additionalProperties: s.json() },
  );
