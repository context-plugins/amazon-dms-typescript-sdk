import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ElasticsearchSettings = {
  /**
   * The Amazon Resource Name (ARN) used by the service to access the IAM role. The role must allow
   * the iam:PassRole action.
   */
  serviceAccessRoleArn: string;
  /**
   * The endpoint for the OpenSearch cluster. DMS uses HTTPS if a transport protocol (http/https) is
   * not specified.
   */
  endpointUri: string;
  /**
   * The maximum percentage of records that can fail to be written before a full load operation
   * stops. To avoid early failure, this counter is only effective after 1000 records are
   * transferred. OpenSearch also has the concept of error monitoring during the last 10 minutes of
   * an Observation Window. If transfer of all records fail in the last 10 minutes, the full load
   * operation stops.
   */
  fullLoadErrorPercentage?: number;
  /**
   * The maximum number of seconds for which DMS retries failed API requests to the OpenSearch
   * cluster.
   */
  errorRetryDuration?: number;
  /**
   * Set this option to true for DMS to migrate documentation using the documentation type _doc.
   * OpenSearch and an Elasticsearch cluster only support the _doc documentation type in versions 7.
   * x and later. The default value is false.
   */
  useNewMappingType?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const elasticsearchSettingsSchema: Schema<ElasticsearchSettings> = s.object<ElasticsearchSettings>(
  {
    serviceAccessRoleArn: s.string(),
    endpointUri: s.string(),
    fullLoadErrorPercentage: s.optional(s.int()),
    errorRetryDuration: s.optional(s.int()),
    useNewMappingType: s.optional(s.boolean()),
    _keysMap: {
      serviceAccessRoleArn: "ServiceAccessRoleArn",
      endpointUri: "EndpointUri",
      fullLoadErrorPercentage: "FullLoadErrorPercentage",
      errorRetryDuration: "ErrorRetryDuration",
      useNewMappingType: "UseNewMappingType",
    },
  },
  { additionalProperties: s.json() },
);
