import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteFleetAdvisorDatabases = {
  AmazonDmSv20160101DeleteFleetAdvisorDatabases: "AmazonDMSv20160101.DeleteFleetAdvisorDatabases",
} as const;
export type XAmzTargetDeleteFleetAdvisorDatabases =
  | (typeof XAmzTargetDeleteFleetAdvisorDatabases)[keyof typeof XAmzTargetDeleteFleetAdvisorDatabases]
  | (string & {});

export const xAmzTargetDeleteFleetAdvisorDatabasesSchema: EnumSchema<XAmzTargetDeleteFleetAdvisorDatabases> =
  s.enumOf<XAmzTargetDeleteFleetAdvisorDatabases>(XAmzTargetDeleteFleetAdvisorDatabases);
