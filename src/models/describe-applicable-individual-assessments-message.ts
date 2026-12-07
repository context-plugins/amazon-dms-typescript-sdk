import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  migrationTypeDescribeApplicableIndividualAssessmentsMessageSchema,
  type MigrationTypeDescribeApplicableIndividualAssessmentsMessage,
} from "./migration-type-describe-applicable-individual-assessments-message.js";

export type DescribeApplicableIndividualAssessmentsMessage = {
  /**
   * Amazon Resource Name (ARN) of a migration task on which you want to base the default list of
   * individual assessments.
   */
  replicationTaskArn?: string;
  /**
   * ARN of a replication instance on which you want to base the default list of individual
   * assessments.
   */
  replicationInstanceArn?: string;
  /**
   * Amazon Resource Name (ARN) of a serverless replication on which you want to base the default
   * list of individual assessments.
   */
  replicationConfigArn?: string;
  /** Name of a database engine that the specified replication instance supports as a source. */
  sourceEngineName?: string;
  /** Name of a database engine that the specified replication instance supports as a target. */
  targetEngineName?: string;
  /** Name of the migration type that each provided individual assessment must support. */
  migrationType?: MigrationTypeDescribeApplicableIndividualAssessmentsMessage;
  /**
   * Maximum number of records to include in the response. If more records exist than the specified
   * MaxRecords value, a pagination token called a marker is included in the response so that the
   * remaining results can be retrieved.
   */
  maxRecords?: number;
  /**
   * Optional pagination token provided by a previous request. If this parameter is specified, the
   * response includes only records beyond the marker, up to the value specified by MaxRecords.
   */
  marker?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeApplicableIndividualAssessmentsMessageSchema: Schema<DescribeApplicableIndividualAssessmentsMessage> =
  s.object<DescribeApplicableIndividualAssessmentsMessage>(
    {
      replicationTaskArn: s.optional(s.string()),
      replicationInstanceArn: s.optional(s.string()),
      replicationConfigArn: s.optional(s.string()),
      sourceEngineName: s.optional(s.string()),
      targetEngineName: s.optional(s.string()),
      migrationType: s.optional(
        s.lazy(() => migrationTypeDescribeApplicableIndividualAssessmentsMessageSchema),
      ),
      maxRecords: s.optional(s.int()),
      marker: s.optional(s.string()),
      _keysMap: {
        replicationTaskArn: "ReplicationTaskArn",
        replicationInstanceArn: "ReplicationInstanceArn",
        replicationConfigArn: "ReplicationConfigArn",
        sourceEngineName: "SourceEngineName",
        targetEngineName: "TargetEngineName",
        migrationType: "MigrationType",
        maxRecords: "MaxRecords",
        marker: "Marker",
      },
    },
    { additionalProperties: s.json() },
  );
