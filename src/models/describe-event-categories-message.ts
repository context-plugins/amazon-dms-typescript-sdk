import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type DescribeEventCategoriesMessage = {
  /**
   * The type of DMS resource that generates events. Valid values: replication-instance |
   * replication-task
   */
  sourceType?: string;
  /** Filters applied to the event categories. */
  filters?: Filter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEventCategoriesMessageSchema: Schema<DescribeEventCategoriesMessage> =
  s.object<DescribeEventCategoriesMessage>(
    {
      sourceType: s.optional(s.string()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      _keysMap: {
        sourceType: "SourceType",
        filters: "Filters",
      },
    },
    { additionalProperties: s.json() },
  );
