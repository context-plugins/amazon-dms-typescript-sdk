import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProvisionData = {
  /** The current provisioning state */
  provisionState?: string;
  /** The number of capacity units the replication is using. */
  provisionedCapacityUnits?: number;
  /** The timestamp when DMS provisioned replication resources. */
  dateProvisioned?: Date;
  /** Whether the new provisioning is available to the replication. */
  isNewProvisioningAvailable?: boolean;
  /** The timestamp when provisioning became available. */
  dateNewProvisioningDataAvailable?: Date;
  /**
   * A message describing the reason that DMS provisioned new resources for the serverless
   * replication.
   */
  reasonForNewProvisioningData?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const provisionDataSchema: Schema<ProvisionData> = s.object<ProvisionData>(
  {
    provisionState: s.optional(s.string()),
    provisionedCapacityUnits: s.optional(s.int()),
    dateProvisioned: s.optional(s.dateTime()),
    isNewProvisioningAvailable: s.optional(s.boolean()),
    dateNewProvisioningDataAvailable: s.optional(s.dateTime()),
    reasonForNewProvisioningData: s.optional(s.string()),
    _keysMap: {
      provisionState: "ProvisionState",
      provisionedCapacityUnits: "ProvisionedCapacityUnits",
      dateProvisioned: "DateProvisioned",
      isNewProvisioningAvailable: "IsNewProvisioningAvailable",
      dateNewProvisioningDataAvailable: "DateNewProvisioningDataAvailable",
      reasonForNewProvisioningData: "ReasonForNewProvisioningData",
    },
  },
  { additionalProperties: s.json() },
);
