import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribePendingMaintenanceActions = {
  AmazonDmSv20160101DescribePendingMaintenanceActions: "AmazonDMSv20160101.DescribePendingMaintenanceActions",
} as const;
export type XAmzTargetDescribePendingMaintenanceActions =
  | (typeof XAmzTargetDescribePendingMaintenanceActions)[keyof typeof XAmzTargetDescribePendingMaintenanceActions]
  | (string & {});

export const xAmzTargetDescribePendingMaintenanceActionsSchema: EnumSchema<XAmzTargetDescribePendingMaintenanceActions> =
  s.enumOf<XAmzTargetDescribePendingMaintenanceActions>(XAmzTargetDescribePendingMaintenanceActions);
