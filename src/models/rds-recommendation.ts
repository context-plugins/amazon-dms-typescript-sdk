import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { rdsConfigurationSchema, type RdsConfiguration } from "./rds-configuration.js";
import { rdsRequirementsSchema, type RdsRequirements } from "./rds-requirements.js";

export type RdsRecommendation = {
  requirementsToTarget?: RdsRequirements;
  targetConfiguration?: RdsConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rdsRecommendationSchema: Schema<RdsRecommendation> = s.object<RdsRecommendation>(
  {
    requirementsToTarget: s.optional(s.lazy(() => rdsRequirementsSchema)),
    targetConfiguration: s.optional(s.lazy(() => rdsConfigurationSchema)),
    _keysMap: {
      requirementsToTarget: "RequirementsToTarget",
      targetConfiguration: "TargetConfiguration",
    },
  },
  { additionalProperties: s.json() },
);
