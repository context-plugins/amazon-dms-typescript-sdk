import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteFleetAdvisorDatabasesResponse = {
  /** The IDs of the databases that the operation deleted. */
  databaseIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteFleetAdvisorDatabasesResponseSchema: Schema<DeleteFleetAdvisorDatabasesResponse> =
  s.object<DeleteFleetAdvisorDatabasesResponse>(
    {
      databaseIds: s.optional(s.array(s.string())),
      _keysMap: {
        databaseIds: "DatabaseIds",
      },
    },
    { additionalProperties: s.json() },
  );
