import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sourceTypeEventSchema, type SourceTypeEvent } from "./source-type-event.js";

export type Event = {
  /** The identifier of an event source. */
  sourceIdentifier?: string;
  /**
   * The type of DMS resource that generates events. Valid values: replication-instance | endpoint |
   * replication-task
   */
  sourceType?: SourceTypeEvent;
  /** The event message. */
  message?: string;
  /** The event categories available for the specified source type. */
  eventCategories?: string[];
  /** The date of the event. */
  date?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventSchema: Schema<Event> = s.object<Event>(
  {
    sourceIdentifier: s.optional(s.string()),
    sourceType: s.optional(s.lazy(() => sourceTypeEventSchema)),
    message: s.optional(s.string()),
    eventCategories: s.optional(s.array(s.string())),
    date: s.optional(s.dateTime()),
    _keysMap: {
      sourceIdentifier: "SourceIdentifier",
      sourceType: "SourceType",
      message: "Message",
      eventCategories: "EventCategories",
      date: "Date",
    },
  },
  { additionalProperties: s.json() },
);
