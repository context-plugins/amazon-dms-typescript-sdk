import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateEventSubscription = {
  AmazonDmSv20160101CreateEventSubscription: "AmazonDMSv20160101.CreateEventSubscription",
} as const;
export type XAmzTargetCreateEventSubscription =
  | (typeof XAmzTargetCreateEventSubscription)[keyof typeof XAmzTargetCreateEventSubscription]
  | (string & {});

export const xAmzTargetCreateEventSubscriptionSchema: EnumSchema<XAmzTargetCreateEventSubscription> =
  s.enumOf<XAmzTargetCreateEventSubscription>(XAmzTargetCreateEventSubscription);
