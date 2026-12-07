import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { migrationProjectSchema, type MigrationProject } from "./migration-project.js";

export type CreateMigrationProjectResponse = {
  migrationProject?: MigrationProject;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createMigrationProjectResponseSchema: Schema<CreateMigrationProjectResponse> =
  s.object<CreateMigrationProjectResponse>(
    {
      migrationProject: s.optional(s.lazy(() => migrationProjectSchema)),
      _keysMap: {
        migrationProject: "MigrationProject",
      },
    },
    { additionalProperties: s.json() },
  );
