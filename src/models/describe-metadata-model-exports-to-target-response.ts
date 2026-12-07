import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { schemaConversionRequestSchema, type SchemaConversionRequest } from "./schema-conversion-request.js";

export type DescribeMetadataModelExportsToTargetResponse = {
  /**
   * Specifies the unique pagination token that makes it possible to display the next page of
   * results. If this parameter is specified, the response includes only records beyond the marker,
   * up to the value specified by MaxRecords. If Marker is returned by a previous response, there
   * are more results available. The value of Marker is a unique pagination token for each page. To
   * retrieve the next page, make the call again using the returned token and keeping all other
   * arguments unchanged.
   */
  marker?: string;
  /**
   * A paginated list of metadata model export requests. DMS never populates the ExportSqlDetails
   * field for this operation.
   */
  requests?: SchemaConversionRequest[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeMetadataModelExportsToTargetResponseSchema: Schema<DescribeMetadataModelExportsToTargetResponse> =
  s.object<DescribeMetadataModelExportsToTargetResponse>(
    {
      marker: s.optional(s.string()),
      requests: s.optional(s.array(s.lazy(() => schemaConversionRequestSchema))),
      _keysMap: {
        marker: "Marker",
        requests: "Requests",
      },
    },
    { additionalProperties: s.json() },
  );
