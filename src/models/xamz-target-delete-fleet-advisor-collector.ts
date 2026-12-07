import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteFleetAdvisorCollector = {
  AmazonDmSv20160101DeleteFleetAdvisorCollector: "AmazonDMSv20160101.DeleteFleetAdvisorCollector",
} as const;
export type XAmzTargetDeleteFleetAdvisorCollector =
  | (typeof XAmzTargetDeleteFleetAdvisorCollector)[keyof typeof XAmzTargetDeleteFleetAdvisorCollector]
  | (string & {});

export const xAmzTargetDeleteFleetAdvisorCollectorSchema: EnumSchema<XAmzTargetDeleteFleetAdvisorCollector> =
  s.enumOf<XAmzTargetDeleteFleetAdvisorCollector>(XAmzTargetDeleteFleetAdvisorCollector);
