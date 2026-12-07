import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";
import { sourceTypeSchema, type SourceType } from "./source-type.js";

export type DescribeEventsMessage = {
  /** The identifier of an event source. */
  sourceIdentifier?: string;
  /**
   * The type of DMS resource that generates events. Valid values: replication-instance |
   * replication-task
   */
  sourceType?: SourceType;
  /** The start time for the events to be listed. */
  startTime?: Date;
  /** The end time for the events to be listed. */
  endTime?: Date;
  /** The duration of the events to be listed. */
  duration?: number;
  /** A list of event categories for the source type that you've chosen. */
  eventCategories?: string[];
  /** Filters applied to events. The only valid filter is replication-instance-id. */
  filters?: Filter[];
  /**
   * The maximum number of records to include in the response. If more records exist than the
   * specified MaxRecords value, a pagination token called a marker is included in the response so
   * that the remaining results can be retrieved. Default: 100 Constraints: Minimum 20, maximum 100.
   */
  maxRecords?: number;
  /**
   * An optional pagination token provided by a previous request. If this parameter is specified,
   * the response includes only records beyond the marker, up to the value specified by MaxRecords.
   */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEventsMessageSchema: Schema<DescribeEventsMessage> = s.object<DescribeEventsMessage>(
  {
    sourceIdentifier: s.optional(s.string()),
    sourceType: s.optional(s.lazy(() => sourceTypeSchema)),
    startTime: s.optional(s.dateTime()),
    endTime: s.optional(s.dateTime()),
    duration: s.optional(s.int()),
    eventCategories: s.optional(s.array(s.string())),
    filters: s.optional(s.array(s.lazy(() => filterSchema))),
    maxRecords: s.optional(s.int()),
    marker: s.optional(s.string()),
    _keysMap: {
      sourceIdentifier: "SourceIdentifier",
      sourceType: "SourceType",
      startTime: "StartTime",
      endTime: "EndTime",
      duration: "Duration",
      eventCategories: "EventCategories",
      filters: "Filters",
      maxRecords: "MaxRecords",
      marker: "Marker",
    },
  },
  { additionalProperties: s.json() },
);
