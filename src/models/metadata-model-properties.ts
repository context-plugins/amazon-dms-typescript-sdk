import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statementPropertiesSchema, type StatementProperties } from "./statement-properties.js";

/** Exactly one member is set. */
export type MetadataModelProperties = {
  statementProperties?: StatementProperties;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metadataModelPropertiesSchema: Schema<MetadataModelProperties> =
  s.object<MetadataModelProperties>(
    {
      statementProperties: s.optional(s.lazy(() => statementPropertiesSchema)),
      _keysMap: {
        statementProperties: "StatementProperties",
      },
    },
    { additionalProperties: s.json() },
  );
