import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FleetAdvisorLsaAnalysisResponse = {
  /** The ID of an LSA analysis run by a Fleet Advisor collector. */
  lsaAnalysisId?: string;
  /** The status of an LSA analysis run by a Fleet Advisor collector. */
  status?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fleetAdvisorLsaAnalysisResponseSchema: Schema<FleetAdvisorLsaAnalysisResponse> =
  s.object<FleetAdvisorLsaAnalysisResponse>(
    {
      lsaAnalysisId: s.optional(s.string()),
      status: s.optional(s.string()),
      _keysMap: {
        lsaAnalysisId: "LsaAnalysisId",
        status: "Status",
      },
    },
    { additionalProperties: s.json() },
  );
