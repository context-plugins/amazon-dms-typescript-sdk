import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApplyPendingMaintenanceActionMessage = {
  /**
   * The Amazon Resource Name (ARN) of the DMS resource that the pending maintenance action applies
   * to.
   */
  replicationInstanceArn: string;
  /**
   * The pending maintenance action to apply to this resource. Valid values: os-upgrade,
   * system-update, db-upgrade, os-patch
   */
  applyAction: string;
  /**
   * A value that specifies the type of opt-in request, or undoes an opt-in request. You can't undo
   * an opt-in request of type immediate. Valid values: immediate - Apply the maintenance action
   * immediately. next-maintenance - Apply the maintenance action during the next maintenance window
   * for the resource. undo-opt-in - Cancel any existing next-maintenance opt-in requests.
   */
  optInType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const applyPendingMaintenanceActionMessageSchema: Schema<ApplyPendingMaintenanceActionMessage> =
  s.object<ApplyPendingMaintenanceActionMessage>(
    {
      replicationInstanceArn: s.string(),
      applyAction: s.string(),
      optInType: s.string(),
      _keysMap: {
        replicationInstanceArn: "ReplicationInstanceArn",
        applyAction: "ApplyAction",
        optInType: "OptInType",
      },
    },
    { additionalProperties: s.json() },
  );
