import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { migrationProjectSchema, type MigrationProject } from "./migration-project.js";

export type DeleteMigrationProjectResponse = {
  migrationProject?: MigrationProject;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteMigrationProjectResponseSchema: Schema<DeleteMigrationProjectResponse> =
  s.object<DeleteMigrationProjectResponse>(
    {
      migrationProject: s.optional(s.lazy(() => migrationProjectSchema)),
      _keysMap: {
        migrationProject: "MigrationProject",
      },
    },
    { additionalProperties: s.json() },
  );
