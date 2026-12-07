import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type DescribeMetadataModelConversionsMessage = {
  /** The migration project name or Amazon Resource Name (ARN). */
  migrationProjectIdentifier: string;
  /**
   * The filters to apply to the metadata model conversion requests. The following filter names are
   * supported: request-id – The request identifier. status – The request status. Valid values:
   * RECEIVED, IN_PROGRESS, SUCCESS, FAILED, CANCELING, CANCELED.
   */
  filters?: Filter[];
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
   * The maximum number of records to include in the response. If more records exist than the
   * specified MaxRecords value, DMS includes a pagination token in the response so that you can
   * retrieve the remaining results.
   */
  maxRecords?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeMetadataModelConversionsMessageSchema: Schema<DescribeMetadataModelConversionsMessage> =
  s.object<DescribeMetadataModelConversionsMessage>(
    {
      migrationProjectIdentifier: s.string(),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      marker: s.optional(s.string()),
      maxRecords: s.optional(s.int()),
      _keysMap: {
        migrationProjectIdentifier: "MigrationProjectIdentifier",
        filters: "Filters",
        marker: "Marker",
        maxRecords: "MaxRecords",
      },
    },
    { additionalProperties: s.json() },
  );
