import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ProcessedObject = {
  /** The name of the database object. */
  name?: string;
  /** The type of the database object. For example, a table, view, procedure, and so on. */
  type?: string;
  /**
   * The type of the data provider. This parameter can store one of the following values: "SOURCE"
   * or "TARGET".
   */
  endpointType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const processedObjectSchema: Schema<ProcessedObject> = s.object<ProcessedObject>(
  {
    name: s.optional(s.string()),
    type: s.optional(s.string()),
    endpointType: s.optional(s.string()),
    _keysMap: {
      name: "Name",
      type: "Type",
      endpointType: "EndpointType",
    },
  },
  { additionalProperties: s.json() },
);
