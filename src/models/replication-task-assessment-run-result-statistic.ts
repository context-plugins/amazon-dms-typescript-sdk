import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ReplicationTaskAssessmentRunResultStatistic = {
  /**
   * The number of individual assessments that successfully passed all checks in the assessment run.
   */
  passed?: number;
  /**
   * The number of individual assessments that failed to meet the criteria defined in the assessment
   * run.
   */
  failed?: number;
  /**
   * The number of individual assessments that encountered a critical error and could not complete
   * properly.
   */
  error?: number;
  /** Indicates that the recent completed AssessmentRun triggered a warning. */
  warning?: number;
  /** The number of individual assessments that were cancelled during the assessment run. */
  cancelled?: number;
  /** The number of individual assessments that were skipped during the assessment run. */
  skipped?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replicationTaskAssessmentRunResultStatisticSchema: Schema<ReplicationTaskAssessmentRunResultStatistic> =
  s.object<ReplicationTaskAssessmentRunResultStatistic>(
    {
      passed: s.optional(s.int()),
      failed: s.optional(s.int()),
      error: s.optional(s.int()),
      warning: s.optional(s.int()),
      cancelled: s.optional(s.int()),
      skipped: s.optional(s.int()),
      _keysMap: {
        passed: "Passed",
        failed: "Failed",
        error: "Error",
        warning: "Warning",
        cancelled: "Cancelled",
        skipped: "Skipped",
      },
    },
    { additionalProperties: s.json() },
  );
