import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventSchema, type Event } from "./event.js";

export type DescribeEventsResponse = {
  /**
   * An optional pagination token provided by a previous request. If this parameter is specified,
   * the response includes only records beyond the marker, up to the value specified by MaxRecords.
   */
  marker?: string;
  /** The events described. */
  events?: Event[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEventsResponseSchema: Schema<DescribeEventsResponse> = s.object<DescribeEventsResponse>(
  {
    marker: s.optional(s.string()),
    events: s.optional(s.array(s.lazy(() => eventSchema))),
    _keysMap: {
      marker: "Marker",
      events: "Events",
    },
  },
  { additionalProperties: s.json() },
);
