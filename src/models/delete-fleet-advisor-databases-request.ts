import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteFleetAdvisorDatabasesRequest = {
  /** The IDs of the Fleet Advisor collector databases to delete. */
  databaseIds: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteFleetAdvisorDatabasesRequestSchema: Schema<DeleteFleetAdvisorDatabasesRequest> =
  s.object<DeleteFleetAdvisorDatabasesRequest>(
    {
      databaseIds: s.array(s.string()),
      _keysMap: {
        databaseIds: "DatabaseIds",
      },
    },
    { additionalProperties: s.json() },
  );
