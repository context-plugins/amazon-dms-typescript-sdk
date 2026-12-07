import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SourceDataSetting = {
  /** The change data capture (CDC) start position for the source data provider. */
  cdcStartPosition?: string;
  /** The change data capture (CDC) start time for the source data provider. */
  cdcStartTime?: Date;
  /** The change data capture (CDC) stop time for the source data provider. */
  cdcStopTime?: Date;
  /**
   * The name of the replication slot on the source data provider. This attribute is only valid for
   * a PostgreSQL or Aurora PostgreSQL source.
   */
  slotName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sourceDataSettingSchema: Schema<SourceDataSetting> = s.object<SourceDataSetting>(
  {
    cdcStartPosition: s.optional(s.string()),
    cdcStartTime: s.optional(s.dateTime()),
    cdcStopTime: s.optional(s.dateTime()),
    slotName: s.optional(s.string()),
    _keysMap: {
      cdcStartPosition: "CDCStartPosition",
      cdcStartTime: "CDCStartTime",
      cdcStopTime: "CDCStopTime",
      slotName: "SlotName",
    },
  },
  { additionalProperties: s.json() },
);
