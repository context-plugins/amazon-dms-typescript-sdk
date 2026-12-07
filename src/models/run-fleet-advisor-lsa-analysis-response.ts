import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RunFleetAdvisorLsaAnalysisResponse = {
  /** The ID of the LSA analysis run. */
  lsaAnalysisId?: string;
  /** The status of the LSA analysis, for example COMPLETED. */
  status?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runFleetAdvisorLsaAnalysisResponseSchema: Schema<RunFleetAdvisorLsaAnalysisResponse> =
  s.object<RunFleetAdvisorLsaAnalysisResponse>(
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
