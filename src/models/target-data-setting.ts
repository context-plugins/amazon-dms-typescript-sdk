import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tablePreparationModeSchema, type TablePreparationMode } from "./table-preparation-mode.js";

export type TargetDataSetting = {
  /**
   * This setting determines how DMS handles the target tables before starting a data migration,
   * either by leaving them untouched, dropping and recreating them, or truncating the existing data
   * in the target tables.
   */
  tablePreparationMode?: TablePreparationMode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const targetDataSettingSchema: Schema<TargetDataSetting> = s.object<TargetDataSetting>(
  {
    tablePreparationMode: s.optional(s.lazy(() => tablePreparationModeSchema)),
    _keysMap: {
      tablePreparationMode: "TablePreparationMode",
    },
  },
  { additionalProperties: s.json() },
);
