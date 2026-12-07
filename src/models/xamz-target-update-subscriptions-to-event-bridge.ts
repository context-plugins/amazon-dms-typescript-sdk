import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateSubscriptionsToEventBridge = {
  AmazonDmSv20160101UpdateSubscriptionsToEventBridge: "AmazonDMSv20160101.UpdateSubscriptionsToEventBridge",
} as const;
export type XAmzTargetUpdateSubscriptionsToEventBridge =
  | (typeof XAmzTargetUpdateSubscriptionsToEventBridge)[keyof typeof XAmzTargetUpdateSubscriptionsToEventBridge]
  | (string & {});

export const xAmzTargetUpdateSubscriptionsToEventBridgeSchema: EnumSchema<XAmzTargetUpdateSubscriptionsToEventBridge> =
  s.enumOf<XAmzTargetUpdateSubscriptionsToEventBridge>(XAmzTargetUpdateSubscriptionsToEventBridge);
