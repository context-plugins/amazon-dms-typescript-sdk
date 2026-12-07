import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeFleetAdvisorCollectors = {
  AmazonDmSv20160101DescribeFleetAdvisorCollectors: "AmazonDMSv20160101.DescribeFleetAdvisorCollectors",
} as const;
export type XAmzTargetDescribeFleetAdvisorCollectors =
  | (typeof XAmzTargetDescribeFleetAdvisorCollectors)[keyof typeof XAmzTargetDescribeFleetAdvisorCollectors]
  | (string & {});

export const xAmzTargetDescribeFleetAdvisorCollectorsSchema: EnumSchema<XAmzTargetDescribeFleetAdvisorCollectors> =
  s.enumOf<XAmzTargetDescribeFleetAdvisorCollectors>(XAmzTargetDescribeFleetAdvisorCollectors);
