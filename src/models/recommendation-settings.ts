import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RecommendationSettings = {
  /**
   * The size of your target instance. Fleet Advisor calculates this value based on your data
   * collection type, such as total capacity and resource utilization. Valid values include
   * "total-capacity" and "utilization".
   */
  instanceSizingType: string;
  /**
   * The deployment option for your target engine. For production databases, Fleet Advisor chooses
   * Multi-AZ deployment. For development or test databases, Fleet Advisor chooses Single-AZ
   * deployment. Valid values include "development" and "production".
   */
  workloadType: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommendationSettingsSchema: Schema<RecommendationSettings> = s.object<RecommendationSettings>(
  {
    instanceSizingType: s.string(),
    workloadType: s.string(),
    _keysMap: {
      instanceSizingType: "InstanceSizingType",
      workloadType: "WorkloadType",
    },
  },
  { additionalProperties: s.json() },
);
