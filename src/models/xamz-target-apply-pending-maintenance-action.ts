import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetApplyPendingMaintenanceAction = {
  AmazonDmSv20160101ApplyPendingMaintenanceAction: "AmazonDMSv20160101.ApplyPendingMaintenanceAction",
} as const;
export type XAmzTargetApplyPendingMaintenanceAction =
  | (typeof XAmzTargetApplyPendingMaintenanceAction)[keyof typeof XAmzTargetApplyPendingMaintenanceAction]
  | (string & {});

export const xAmzTargetApplyPendingMaintenanceActionSchema: EnumSchema<XAmzTargetApplyPendingMaintenanceAction> =
  s.enumOf<XAmzTargetApplyPendingMaintenanceAction>(XAmzTargetApplyPendingMaintenanceAction);
