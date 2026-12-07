import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterSchema, type Filter } from "./filter.js";

export type DescribePendingMaintenanceActionsMessage = {
  /** The Amazon Resource Name (ARN) of the replication instance. */
  replicationInstanceArn?: string;
  filters?: Filter[];
  /**
   * An optional pagination token provided by a previous request. If this parameter is specified,
   * the response includes only records beyond the marker, up to the value specified by MaxRecords.
   */
  marker?: string;
  /**
   * The maximum number of records to include in the response. If more records exist than the
   * specified MaxRecords value, a pagination token called a marker is included in the response so
   * that the remaining results can be retrieved. Default: 100 Constraints: Minimum 20, maximum 100.
   */
  maxRecords?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describePendingMaintenanceActionsMessageSchema: Schema<DescribePendingMaintenanceActionsMessage> =
  s.object<DescribePendingMaintenanceActionsMessage>(
    {
      replicationInstanceArn: s.optional(s.string()),
      filters: s.optional(s.array(s.lazy(() => filterSchema))),
      marker: s.optional(s.string()),
      maxRecords: s.optional(s.int()),
      _keysMap: {
        replicationInstanceArn: "ReplicationInstanceArn",
        filters: "Filters",
        marker: "Marker",
        maxRecords: "MaxRecords",
      },
    },
    { additionalProperties: s.json() },
  );
