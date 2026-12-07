import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FailedDependencyFault = {
  message?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const failedDependencyFaultSchema: Schema<FailedDependencyFault> = s.object<FailedDependencyFault>(
  {
    message: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
