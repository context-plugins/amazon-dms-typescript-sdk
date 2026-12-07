import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteEventSubscription = {
  AmazonDmSv20160101DeleteEventSubscription: "AmazonDMSv20160101.DeleteEventSubscription",
} as const;
export type XAmzTargetDeleteEventSubscription =
  | (typeof XAmzTargetDeleteEventSubscription)[keyof typeof XAmzTargetDeleteEventSubscription]
  | (string & {});

export const xAmzTargetDeleteEventSubscriptionSchema: EnumSchema<XAmzTargetDeleteEventSubscription> =
  s.enumOf<XAmzTargetDeleteEventSubscription>(XAmzTargetDeleteEventSubscription);
