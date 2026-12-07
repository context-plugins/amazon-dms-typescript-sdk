import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { endpointTypeSchema, type EndpointType } from "./endpoint-type.js";

export type SupportedEndpointType = {
  /**
   * The database engine name. Valid values, depending on the EndpointType, include "mysql",
   * "oracle", "postgres", "mariadb", "aurora", "aurora-postgresql", "redshift", "s3", "db2",
   * "db2-zos", "azuredb", "sybase", "dynamodb", "mongodb", "kinesis", "kafka", "elasticsearch",
   * "documentdb", "sqlserver", "neptune", and "babelfish".
   */
  engineName?: string;
  /** Indicates if change data capture (CDC) is supported. */
  supportsCdc?: boolean;
  /** The type of endpoint. Valid values are source and target. */
  endpointType?: EndpointType;
  /**
   * The earliest DMS engine version that supports this endpoint engine. Note that endpoint engines
   * released with DMS versions earlier than 3.1.1 do not return a value for this parameter.
   */
  replicationInstanceEngineMinimumVersion?: string;
  /**
   * The expanded name for the engine name. For example, if the EngineName parameter is "aurora",
   * this value would be "Amazon Aurora MySQL".
   */
  engineDisplayName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const supportedEndpointTypeSchema: Schema<SupportedEndpointType> = s.object<SupportedEndpointType>(
  {
    engineName: s.optional(s.string()),
    supportsCdc: s.optional(s.boolean()),
    endpointType: s.optional(s.lazy(() => endpointTypeSchema)),
    replicationInstanceEngineMinimumVersion: s.optional(s.string()),
    engineDisplayName: s.optional(s.string()),
    _keysMap: {
      engineName: "EngineName",
      supportsCdc: "SupportsCDC",
      endpointType: "EndpointType",
      replicationInstanceEngineMinimumVersion: "ReplicationInstanceEngineMinimumVersion",
      engineDisplayName: "EngineDisplayName",
    },
  },
  { additionalProperties: s.json() },
);
