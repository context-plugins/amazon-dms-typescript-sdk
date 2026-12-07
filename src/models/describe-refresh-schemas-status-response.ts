import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { refreshSchemasStatusSchema, type RefreshSchemasStatus } from "./refresh-schemas-status.js";

export type DescribeRefreshSchemasStatusResponse = {
  refreshSchemasStatus?: RefreshSchemasStatus;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeRefreshSchemasStatusResponseSchema: Schema<DescribeRefreshSchemasStatusResponse> =
  s.object<DescribeRefreshSchemasStatusResponse>(
    {
      refreshSchemasStatus: s.optional(s.lazy(() => refreshSchemasStatusSchema)),
      _keysMap: {
        refreshSchemasStatus: "RefreshSchemasStatus",
      },
    },
    { additionalProperties: s.json() },
  );
