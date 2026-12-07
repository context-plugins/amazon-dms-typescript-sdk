import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { migrationProjectSchema, type MigrationProject } from "./migration-project.js";

export type DescribeMigrationProjectsResponse = {
  /**
   * Specifies the unique pagination token that makes it possible to display the next page of
   * results. If this parameter is specified, the response includes only records beyond the marker,
   * up to the value specified by MaxRecords. If Marker is returned by a previous response, there
   * are more results available. The value of Marker is a unique pagination token for each page. To
   * retrieve the next page, make the call again using the returned token and keeping all other
   * arguments unchanged.
   */
  marker?: string;
  /** A description of migration projects. */
  migrationProjects?: MigrationProject[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeMigrationProjectsResponseSchema: Schema<DescribeMigrationProjectsResponse> =
  s.object<DescribeMigrationProjectsResponse>(
    {
      marker: s.optional(s.string()),
      migrationProjects: s.optional(s.array(s.lazy(() => migrationProjectSchema))),
      _keysMap: {
        marker: "Marker",
        migrationProjects: "MigrationProjects",
      },
    },
    { additionalProperties: s.json() },
  );
