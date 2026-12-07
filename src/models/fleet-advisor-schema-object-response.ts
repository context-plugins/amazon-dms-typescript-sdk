import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FleetAdvisorSchemaObjectResponse = {
  /** The ID of a schema object in a Fleet Advisor collector inventory. */
  schemaId?: string;
  /**
   * The type of the schema object, as reported by the database engine. Examples include the
   * following: function trigger SYSTEM_TABLE QUEUE
   */
  objectType?: string;
  /** The number of objects in a schema object in a Fleet Advisor collector inventory. */
  numberOfObjects?: number;
  /** The number of lines of code in a schema object in a Fleet Advisor collector inventory. */
  codeLineCount?: number;
  /** The size level of the code in a schema object in a Fleet Advisor collector inventory. */
  codeSize?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const fleetAdvisorSchemaObjectResponseSchema: Schema<FleetAdvisorSchemaObjectResponse> =
  s.object<FleetAdvisorSchemaObjectResponse>(
    {
      schemaId: s.optional(s.string()),
      objectType: s.optional(s.string()),
      numberOfObjects: s.optional(s.int()),
      codeLineCount: s.optional(s.int()),
      codeSize: s.optional(s.int()),
      _keysMap: {
        schemaId: "SchemaId",
        objectType: "ObjectType",
        numberOfObjects: "NumberOfObjects",
        codeLineCount: "CodeLineCount",
        codeSize: "CodeSize",
      },
    },
    { additionalProperties: s.json() },
  );
