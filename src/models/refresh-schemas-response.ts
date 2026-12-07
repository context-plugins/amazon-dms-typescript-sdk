import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { refreshSchemasStatusSchema, type RefreshSchemasStatus } from "./refresh-schemas-status.js";

export type RefreshSchemasResponse = {
  refreshSchemasStatus?: RefreshSchemasStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const refreshSchemasResponseSchema: Schema<RefreshSchemasResponse> = s.object<RefreshSchemasResponse>(
  {
    refreshSchemasStatus: s.optional(s.lazy(() => refreshSchemasStatusSchema)),
    _keysMap: {
      refreshSchemasStatus: "RefreshSchemasStatus",
    },
  },
  { additionalProperties: s.json() },
);
