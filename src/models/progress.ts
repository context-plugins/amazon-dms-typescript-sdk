import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { processedObjectSchema, type ProcessedObject } from "./processed-object.js";

export type Progress = {
  /** The percent complete for the current step of the schema conversion operation. */
  progressPercent?: number;
  /** The number of objects in this schema conversion operation. */
  totalObjects?: number;
  /**
   * The step of the schema conversion operation. This parameter can store one of the following
   * values: IN_PROGRESS – The operation is running. LOADING_METADATA – Loads metadata from the
   * source database. COUNTING_OBJECTS – Determines the number of objects involved in the operation.
   * ANALYZING – Analyzes the source database objects. CONVERTING – Converts the source database
   * objects to a format compatible with the target database. APPLYING – Applies the converted code
   * to the target database. FINISHED – The operation completed successfully.
   */
  progressStep?: string;
  processedObject?: ProcessedObject;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const progressSchema: Schema<Progress> = s.object<Progress>(
  {
    progressPercent: s.optional(s.float64()),
    totalObjects: s.optional(s.int()),
    progressStep: s.optional(s.string()),
    processedObject: s.optional(s.lazy(() => processedObjectSchema)),
    _keysMap: {
      progressPercent: "ProgressPercent",
      totalObjects: "TotalObjects",
      progressStep: "ProgressStep",
      processedObject: "ProcessedObject",
    },
  },
  { additionalProperties: s.json() },
);
