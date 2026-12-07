import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeFleetAdvisorDatabases = {
  AmazonDmSv20160101DescribeFleetAdvisorDatabases: "AmazonDMSv20160101.DescribeFleetAdvisorDatabases",
} as const;
export type XAmzTargetDescribeFleetAdvisorDatabases =
  | (typeof XAmzTargetDescribeFleetAdvisorDatabases)[keyof typeof XAmzTargetDescribeFleetAdvisorDatabases]
  | (string & {});

export const xAmzTargetDescribeFleetAdvisorDatabasesSchema: EnumSchema<XAmzTargetDescribeFleetAdvisorDatabases> =
  s.enumOf<XAmzTargetDescribeFleetAdvisorDatabases>(XAmzTargetDescribeFleetAdvisorDatabases);
