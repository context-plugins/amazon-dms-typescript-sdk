import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { defaultErrorDetailsSchema, type DefaultErrorDetails } from "./default-error-details.js";

/** Exactly one member is set. */
export type ErrorDetails = {
  defaultErrorDetails?: DefaultErrorDetails;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const errorDetailsSchema: Schema<ErrorDetails> = s.object<ErrorDetails>(
  {
    defaultErrorDetails: s.optional(s.lazy(() => defaultErrorDetailsSchema)),
  },
  { additionalProperties: s.json() },
);
