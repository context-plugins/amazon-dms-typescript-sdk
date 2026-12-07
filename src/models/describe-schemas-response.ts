import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeSchemasResponse = {
  /**
   * An optional pagination token provided by a previous request. If this parameter is specified,
   * the response includes only records beyond the marker, up to the value specified by MaxRecords.
   */
  marker?: string;
  /** The described schema. */
  schemas?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSchemasResponseSchema: Schema<DescribeSchemasResponse> =
  s.object<DescribeSchemasResponse>(
    {
      marker: s.optional(s.string()),
      schemas: s.optional(s.array(s.string())),
      _keysMap: {
        marker: "Marker",
        schemas: "Schemas",
      },
    },
    { additionalProperties: s.json() },
  );
