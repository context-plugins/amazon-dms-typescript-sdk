import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type InventoryData = {
  /** The number of databases in the Fleet Advisor collector inventory. */
  numberOfDatabases?: number;
  /** The number of schemas in the Fleet Advisor collector inventory. */
  numberOfSchemas?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const inventoryDataSchema: Schema<InventoryData> = s.object<InventoryData>(
  {
    numberOfDatabases: s.optional(s.int()),
    numberOfSchemas: s.optional(s.int()),
    _keysMap: {
      numberOfDatabases: "NumberOfDatabases",
      numberOfSchemas: "NumberOfSchemas",
    },
  },
  { additionalProperties: s.json() },
);
