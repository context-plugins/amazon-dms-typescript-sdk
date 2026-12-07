import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StatementProperties = {
  /** The SQL text of the statement. */
  definition: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const statementPropertiesSchema: Schema<StatementProperties> = s.object<StatementProperties>(
  {
    definition: s.string(),
    _keysMap: {
      definition: "Definition",
    },
  },
  { additionalProperties: s.json() },
);
