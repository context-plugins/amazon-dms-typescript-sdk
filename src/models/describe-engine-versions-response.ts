import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { engineVersionSchema, type EngineVersion } from "./engine-version.js";

export type DescribeEngineVersionsResponse = {
  /**
   * Returned EngineVersion objects that describe the replication instance engine versions used in
   * the project.
   */
  engineVersions?: EngineVersion[];
  /**
   * An optional pagination token provided by a previous request. If this parameter is specified,
   * the response includes only records beyond the marker, up to the value specified by MaxRecords.
   */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEngineVersionsResponseSchema: Schema<DescribeEngineVersionsResponse> =
  s.object<DescribeEngineVersionsResponse>(
    {
      engineVersions: s.optional(s.array(s.lazy(() => engineVersionSchema))),
      marker: s.optional(s.string()),
      _keysMap: {
        engineVersions: "EngineVersions",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
