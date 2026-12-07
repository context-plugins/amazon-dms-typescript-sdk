import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the Fleet Advisor collector. */
export const CollectorStatus = {
  Unregistered: "UNREGISTERED",
  Active: "ACTIVE",
} as const;
export type CollectorStatus = (typeof CollectorStatus)[keyof typeof CollectorStatus] | (string & {});

export const collectorStatusSchema: EnumSchema<CollectorStatus> = s.enumOf<CollectorStatus>(CollectorStatus);
