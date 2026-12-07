import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LakehouseSettings = {
  /**
   * The Amazon Resource Name (ARN) of the Lakehouse resource that serves as the target for this
   * endpoint.
   */
  arn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lakehouseSettingsSchema: Schema<LakehouseSettings> = s.object<LakehouseSettings>(
  {
    arn: s.string(),
    _keysMap: {
      arn: "Arn",
    },
  },
  { additionalProperties: s.json() },
);
