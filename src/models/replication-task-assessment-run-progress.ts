import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReplicationTaskAssessmentRunProgress = {
  /** The number of individual assessments that are specified to run. */
  individualAssessmentCount?: number;
  /** The number of individual assessments that have completed, successfully or not. */
  individualAssessmentCompletedCount?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicationTaskAssessmentRunProgressSchema: Schema<ReplicationTaskAssessmentRunProgress> =
  s.object<ReplicationTaskAssessmentRunProgress>(
    {
      individualAssessmentCount: s.optional(s.int()),
      individualAssessmentCompletedCount: s.optional(s.int()),
      _keysMap: {
        individualAssessmentCount: "IndividualAssessmentCount",
        individualAssessmentCompletedCount: "IndividualAssessmentCompletedCount",
      },
    },
    { additionalProperties: s.json() },
  );
