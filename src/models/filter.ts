import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Filter = {
  /** The name of the filter as specified for a Describe* or similar operation. */
  name: string;
  /** The filter value, which can specify one or more values used to narrow the returned results. */
  values: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterSchema: Schema<Filter> = s.object<Filter>(
  {
    name: s.string(),
    values: s.array(s.string()),
    _keysMap: {
      name: "Name",
      values: "Values",
    },
  },
  { additionalProperties: s.json() },
);
