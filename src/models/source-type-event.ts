import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of DMS resource that generates events. Valid values: replication-instance | endpoint |
 * replication-task
 */
export const SourceTypeEvent = {
  ReplicationInstance: "replication-instance",
} as const;
export type SourceTypeEvent = (typeof SourceTypeEvent)[keyof typeof SourceTypeEvent] | (string & {});

export const sourceTypeEventSchema: EnumSchema<SourceTypeEvent> = s.enumOf<SourceTypeEvent>(SourceTypeEvent);
