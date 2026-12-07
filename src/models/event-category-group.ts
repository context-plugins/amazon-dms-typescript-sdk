import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EventCategoryGroup = {
  /**
   * The type of DMS resource that generates events. Valid values: replication-instance |
   * replication-server | security-group | replication-task
   */
  sourceType?: string;
  /** A list of event categories from a source type that you've chosen. */
  eventCategories?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventCategoryGroupSchema: Schema<EventCategoryGroup> = s.object<EventCategoryGroup>(
  {
    sourceType: s.optional(s.string()),
    eventCategories: s.optional(s.array(s.string())),
    _keysMap: {
      sourceType: "SourceType",
      eventCategories: "EventCategories",
    },
  },
  { additionalProperties: s.json() },
);
