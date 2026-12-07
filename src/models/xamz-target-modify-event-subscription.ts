import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetModifyEventSubscription = {
  AmazonDmSv20160101ModifyEventSubscription: "AmazonDMSv20160101.ModifyEventSubscription",
} as const;
export type XAmzTargetModifyEventSubscription =
  | (typeof XAmzTargetModifyEventSubscription)[keyof typeof XAmzTargetModifyEventSubscription]
  | (string & {});

export const xAmzTargetModifyEventSubscriptionSchema: EnumSchema<XAmzTargetModifyEventSubscription> =
  s.enumOf<XAmzTargetModifyEventSubscription>(XAmzTargetModifyEventSubscription);
