import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateFleetAdvisorCollector = {
  AmazonDmSv20160101CreateFleetAdvisorCollector: "AmazonDMSv20160101.CreateFleetAdvisorCollector",
} as const;
export type XAmzTargetCreateFleetAdvisorCollector =
  | (typeof XAmzTargetCreateFleetAdvisorCollector)[keyof typeof XAmzTargetCreateFleetAdvisorCollector]
  | (string & {});

export const xAmzTargetCreateFleetAdvisorCollectorSchema: EnumSchema<XAmzTargetCreateFleetAdvisorCollector> =
  s.enumOf<XAmzTargetCreateFleetAdvisorCollector>(XAmzTargetCreateFleetAdvisorCollector);
