import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetApplyPendingMaintenanceActionSchema,
  type XAmzTargetApplyPendingMaintenanceAction,
} from "../models/xamz-target-apply-pending-maintenance-action.js";
import {
  xAmzTargetBatchStartRecommendationsSchema,
  type XAmzTargetBatchStartRecommendations,
} from "../models/xamz-target-batch-start-recommendations.js";
import {
  xAmzTargetCancelReplicationTaskAssessmentRunSchema,
  type XAmzTargetCancelReplicationTaskAssessmentRun,
} from "../models/xamz-target-cancel-replication-task-assessment-run.js";
import {
  xAmzTargetCreateEndpointSchema,
  type XAmzTargetCreateEndpoint,
} from "../models/xamz-target-create-endpoint.js";
import {
  xAmzTargetCreateEventSubscriptionSchema,
  type XAmzTargetCreateEventSubscription,
} from "../models/xamz-target-create-event-subscription.js";
import {
  xAmzTargetCreateFleetAdvisorCollectorSchema,
  type XAmzTargetCreateFleetAdvisorCollector,
} from "../models/xamz-target-create-fleet-advisor-collector.js";
import {
  xAmzTargetCreateReplicationInstanceSchema,
  type XAmzTargetCreateReplicationInstance,
} from "../models/xamz-target-create-replication-instance.js";
import {
  xAmzTargetCreateReplicationSubnetGroupSchema,
  type XAmzTargetCreateReplicationSubnetGroup,
} from "../models/xamz-target-create-replication-subnet-group.js";
import {
  xAmzTargetCreateReplicationTaskSchema,
  type XAmzTargetCreateReplicationTask,
} from "../models/xamz-target-create-replication-task.js";
import {
  xAmzTargetDeleteCertificateSchema,
  type XAmzTargetDeleteCertificate,
} from "../models/xamz-target-delete-certificate.js";
import {
  xAmzTargetDeleteConnectionSchema,
  type XAmzTargetDeleteConnection,
} from "../models/xamz-target-delete-connection.js";
import {
  xAmzTargetDeleteEndpointSchema,
  type XAmzTargetDeleteEndpoint,
} from "../models/xamz-target-delete-endpoint.js";
import {
  xAmzTargetDeleteEventSubscriptionSchema,
  type XAmzTargetDeleteEventSubscription,
} from "../models/xamz-target-delete-event-subscription.js";
import {
  xAmzTargetDeleteFleetAdvisorCollectorSchema,
  type XAmzTargetDeleteFleetAdvisorCollector,
} from "../models/xamz-target-delete-fleet-advisor-collector.js";
import {
  xAmzTargetDeleteFleetAdvisorDatabasesSchema,
  type XAmzTargetDeleteFleetAdvisorDatabases,
} from "../models/xamz-target-delete-fleet-advisor-databases.js";
import {
  xAmzTargetDeleteReplicationInstanceSchema,
  type XAmzTargetDeleteReplicationInstance,
} from "../models/xamz-target-delete-replication-instance.js";
import {
  xAmzTargetDeleteReplicationSubnetGroupSchema,
  type XAmzTargetDeleteReplicationSubnetGroup,
} from "../models/xamz-target-delete-replication-subnet-group.js";
import {
  xAmzTargetDeleteReplicationTaskAssessmentRunSchema,
  type XAmzTargetDeleteReplicationTaskAssessmentRun,
} from "../models/xamz-target-delete-replication-task-assessment-run.js";
import {
  xAmzTargetDeleteReplicationTaskSchema,
  type XAmzTargetDeleteReplicationTask,
} from "../models/xamz-target-delete-replication-task.js";
import {
  xAmzTargetDescribeAccountAttributesSchema,
  type XAmzTargetDescribeAccountAttributes,
} from "../models/xamz-target-describe-account-attributes.js";
import {
  xAmzTargetDescribeApplicableIndividualAssessmentsSchema,
  type XAmzTargetDescribeApplicableIndividualAssessments,
} from "../models/xamz-target-describe-applicable-individual-assessments.js";
import {
  xAmzTargetDescribeCertificatesSchema,
  type XAmzTargetDescribeCertificates,
} from "../models/xamz-target-describe-certificates.js";
import {
  xAmzTargetDescribeConnectionsSchema,
  type XAmzTargetDescribeConnections,
} from "../models/xamz-target-describe-connections.js";
import {
  xAmzTargetDescribeEndpointSettingsSchema,
  type XAmzTargetDescribeEndpointSettings,
} from "../models/xamz-target-describe-endpoint-settings.js";
import {
  xAmzTargetDescribeEndpointTypesSchema,
  type XAmzTargetDescribeEndpointTypes,
} from "../models/xamz-target-describe-endpoint-types.js";
import {
  xAmzTargetDescribeEndpointsSchema,
  type XAmzTargetDescribeEndpoints,
} from "../models/xamz-target-describe-endpoints.js";
import {
  xAmzTargetDescribeEventCategoriesSchema,
  type XAmzTargetDescribeEventCategories,
} from "../models/xamz-target-describe-event-categories.js";
import {
  xAmzTargetDescribeEventSubscriptionsSchema,
  type XAmzTargetDescribeEventSubscriptions,
} from "../models/xamz-target-describe-event-subscriptions.js";
import {
  xAmzTargetDescribeEventsSchema,
  type XAmzTargetDescribeEvents,
} from "../models/xamz-target-describe-events.js";
import {
  xAmzTargetDescribeFleetAdvisorCollectorsSchema,
  type XAmzTargetDescribeFleetAdvisorCollectors,
} from "../models/xamz-target-describe-fleet-advisor-collectors.js";
import {
  xAmzTargetDescribeFleetAdvisorDatabasesSchema,
  type XAmzTargetDescribeFleetAdvisorDatabases,
} from "../models/xamz-target-describe-fleet-advisor-databases.js";
import {
  xAmzTargetDescribeFleetAdvisorLsaAnalysisSchema,
  type XAmzTargetDescribeFleetAdvisorLsaAnalysis,
} from "../models/xamz-target-describe-fleet-advisor-lsa-analysis.js";
import {
  xAmzTargetDescribeFleetAdvisorSchemaObjectSummarySchema,
  type XAmzTargetDescribeFleetAdvisorSchemaObjectSummary,
} from "../models/xamz-target-describe-fleet-advisor-schema-object-summary.js";
import {
  xAmzTargetDescribeFleetAdvisorSchemasSchema,
  type XAmzTargetDescribeFleetAdvisorSchemas,
} from "../models/xamz-target-describe-fleet-advisor-schemas.js";
import {
  xAmzTargetDescribeOrderableReplicationInstancesSchema,
  type XAmzTargetDescribeOrderableReplicationInstances,
} from "../models/xamz-target-describe-orderable-replication-instances.js";
import {
  xAmzTargetDescribePendingMaintenanceActionsSchema,
  type XAmzTargetDescribePendingMaintenanceActions,
} from "../models/xamz-target-describe-pending-maintenance-actions.js";
import {
  xAmzTargetDescribeRecommendationLimitationsSchema,
  type XAmzTargetDescribeRecommendationLimitations,
} from "../models/xamz-target-describe-recommendation-limitations.js";
import {
  xAmzTargetDescribeRecommendationsSchema,
  type XAmzTargetDescribeRecommendations,
} from "../models/xamz-target-describe-recommendations.js";
import {
  xAmzTargetDescribeRefreshSchemasStatusSchema,
  type XAmzTargetDescribeRefreshSchemasStatus,
} from "../models/xamz-target-describe-refresh-schemas-status.js";
import {
  xAmzTargetDescribeReplicationInstanceTaskLogsSchema,
  type XAmzTargetDescribeReplicationInstanceTaskLogs,
} from "../models/xamz-target-describe-replication-instance-task-logs.js";
import {
  xAmzTargetDescribeReplicationInstancesSchema,
  type XAmzTargetDescribeReplicationInstances,
} from "../models/xamz-target-describe-replication-instances.js";
import {
  xAmzTargetDescribeReplicationSubnetGroupsSchema,
  type XAmzTargetDescribeReplicationSubnetGroups,
} from "../models/xamz-target-describe-replication-subnet-groups.js";
import {
  xAmzTargetDescribeReplicationTaskAssessmentResultsSchema,
  type XAmzTargetDescribeReplicationTaskAssessmentResults,
} from "../models/xamz-target-describe-replication-task-assessment-results.js";
import {
  xAmzTargetDescribeReplicationTaskAssessmentRunsSchema,
  type XAmzTargetDescribeReplicationTaskAssessmentRuns,
} from "../models/xamz-target-describe-replication-task-assessment-runs.js";
import {
  xAmzTargetDescribeReplicationTaskIndividualAssessmentsSchema,
  type XAmzTargetDescribeReplicationTaskIndividualAssessments,
} from "../models/xamz-target-describe-replication-task-individual-assessments.js";
import {
  xAmzTargetDescribeReplicationTasksSchema,
  type XAmzTargetDescribeReplicationTasks,
} from "../models/xamz-target-describe-replication-tasks.js";
import {
  xAmzTargetDescribeSchemasSchema,
  type XAmzTargetDescribeSchemas,
} from "../models/xamz-target-describe-schemas.js";
import {
  xAmzTargetDescribeTableStatisticsSchema,
  type XAmzTargetDescribeTableStatistics,
} from "../models/xamz-target-describe-table-statistics.js";
import {
  xAmzTargetImportCertificateSchema,
  type XAmzTargetImportCertificate,
} from "../models/xamz-target-import-certificate.js";
import {
  xAmzTargetListTagsForResourceSchema,
  type XAmzTargetListTagsForResource,
} from "../models/xamz-target-list-tags-for-resource.js";
import {
  xAmzTargetModifyEndpointSchema,
  type XAmzTargetModifyEndpoint,
} from "../models/xamz-target-modify-endpoint.js";
import {
  xAmzTargetModifyEventSubscriptionSchema,
  type XAmzTargetModifyEventSubscription,
} from "../models/xamz-target-modify-event-subscription.js";
import {
  xAmzTargetModifyReplicationInstanceSchema,
  type XAmzTargetModifyReplicationInstance,
} from "../models/xamz-target-modify-replication-instance.js";
import {
  xAmzTargetModifyReplicationSubnetGroupSchema,
  type XAmzTargetModifyReplicationSubnetGroup,
} from "../models/xamz-target-modify-replication-subnet-group.js";
import {
  xAmzTargetModifyReplicationTaskSchema,
  type XAmzTargetModifyReplicationTask,
} from "../models/xamz-target-modify-replication-task.js";
import {
  xAmzTargetMoveReplicationTaskSchema,
  type XAmzTargetMoveReplicationTask,
} from "../models/xamz-target-move-replication-task.js";
import {
  xAmzTargetRebootReplicationInstanceSchema,
  type XAmzTargetRebootReplicationInstance,
} from "../models/xamz-target-reboot-replication-instance.js";
import {
  xAmzTargetRefreshSchemasSchema,
  type XAmzTargetRefreshSchemas,
} from "../models/xamz-target-refresh-schemas.js";
import {
  xAmzTargetReloadTablesSchema,
  type XAmzTargetReloadTables,
} from "../models/xamz-target-reload-tables.js";
import {
  xAmzTargetRemoveTagsFromResourceSchema,
  type XAmzTargetRemoveTagsFromResource,
} from "../models/xamz-target-remove-tags-from-resource.js";
import {
  xAmzTargetRunFleetAdvisorLsaAnalysisSchema,
  type XAmzTargetRunFleetAdvisorLsaAnalysis,
} from "../models/xamz-target-run-fleet-advisor-lsa-analysis.js";
import {
  xAmzTargetStartRecommendationsSchema,
  type XAmzTargetStartRecommendations,
} from "../models/xamz-target-start-recommendations.js";
import {
  xAmzTargetStartReplicationTaskAssessmentRunSchema,
  type XAmzTargetStartReplicationTaskAssessmentRun,
} from "../models/xamz-target-start-replication-task-assessment-run.js";
import {
  xAmzTargetStartReplicationTaskAssessmentSchema,
  type XAmzTargetStartReplicationTaskAssessment,
} from "../models/xamz-target-start-replication-task-assessment.js";
import {
  xAmzTargetStartReplicationTaskSchema,
  type XAmzTargetStartReplicationTask,
} from "../models/xamz-target-start-replication-task.js";
import {
  xAmzTargetStopReplicationTaskSchema,
  type XAmzTargetStopReplicationTask,
} from "../models/xamz-target-stop-replication-task.js";
import {
  xAmzTargetTestConnectionSchema,
  type XAmzTargetTestConnection,
} from "../models/xamz-target-test-connection.js";
import {
  xAmzTargetUpdateSubscriptionsToEventBridgeSchema,
  type XAmzTargetUpdateSubscriptionsToEventBridge,
} from "../models/xamz-target-update-subscriptions-to-event-bridge.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class AwsDatabaseMigrationService {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add Tags To Resource
   *
   * @remarks
   * Adds metadata tags to an DMS resource, including replication instance, endpoint, subnet group,
   * and migration task. These tags can also be used with cost allocation reporting to track cost
   * associated with DMS resources, or used in a Condition statement in an IAM policy for DMS. For
   * more information, see Tag data type description.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.AddTagsToResourceError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  addTagsToResource(
    request: AwsDatabaseMigrationService.AddTagsToResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.AddTagsToResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AddTagsToResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.AddTagsToResourceError,
      },
      options,
    );
  }

  /**
   * Apply Pending Maintenance Action
   *
   * @remarks
   * Applies a pending maintenance action to a resource (for example, to a replication instance).
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.ApplyPendingMaintenanceActionError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  applyPendingMaintenanceAction(
    request: AwsDatabaseMigrationService.ApplyPendingMaintenanceActionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.ApplyPendingMaintenanceActionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ApplyPendingMaintenanceAction"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetApplyPendingMaintenanceActionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.ApplyPendingMaintenanceActionError,
      },
      options,
    );
  }

  /**
   * Batch Start Recommendations
   *
   * @remarks
   * End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web
   * Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the
   * Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor;
   * resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support.
   * Starts the analysis of up to 20 source databases to recommend target engines for each source
   * database. This is a batch version of StartRecommendations. The result of analysis of each
   * source database is reported individually in the response. Because the batch request can result
   * in a combination of successful and unsuccessful actions, you should check for batch errors even
   * when the call returns an HTTP status code of 200.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.BatchStartRecommendationsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  batchStartRecommendations(
    request: AwsDatabaseMigrationService.BatchStartRecommendationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.BatchStartRecommendationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#BatchStartRecommendations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetBatchStartRecommendationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.BatchStartRecommendationsError,
      },
      options,
    );
  }

  /**
   * Cancel Replication Task Assessment Run
   *
   * @remarks
   * Cancels a single premigration assessment run. This operation prevents any individual
   * assessments from running if they haven't started running. It also attempts to cancel any
   * individual assessments that are currently running.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.CancelReplicationTaskAssessmentRunError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelReplicationTaskAssessmentRun(
    request: AwsDatabaseMigrationService.CancelReplicationTaskAssessmentRunRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.CancelReplicationTaskAssessmentRunError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CancelReplicationTaskAssessmentRun"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCancelReplicationTaskAssessmentRunSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.CancelReplicationTaskAssessmentRunError,
      },
      options,
    );
  }

  /**
   * Create Endpoint
   *
   * @remarks
   * Creates an endpoint using the provided settings. For a MySQL source or target endpoint, don't
   * explicitly specify the database using the DatabaseName request parameter on the CreateEndpoint
   * API call. Specifying DatabaseName when you create a MySQL endpoint replicates all the task
   * tables to this single database. For MySQL endpoints, you specify the database only when you
   * specify the schema in the table-mapping rules of the DMS task.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.CreateEndpointError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createEndpoint(
    request: AwsDatabaseMigrationService.CreateEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.CreateEndpointError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateEndpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateEndpointSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.CreateEndpointError,
      },
      options,
    );
  }

  /**
   * Create Event Subscription
   *
   * @remarks
   * Creates an DMS event notification subscription. You can specify the type of source (SourceType)
   * you want to be notified of, provide a list of DMS source IDs (SourceIds) that triggers the
   * events, and provide a list of event categories (EventCategories) for events you want to be
   * notified of. If you specify both the SourceType and SourceIds, such as SourceType =
   * replication-instance and SourceIdentifier = my-replinstance, you will be notified of all the
   * replication instance events for the specified source. If you specify a SourceType but don't
   * specify a SourceIdentifier, you receive notice of the events for that source type for all your
   * DMS sources. If you don't specify either SourceType nor SourceIdentifier, you will be notified
   * of events generated from all DMS sources belonging to your customer account. For more
   * information about DMS events, see Working with Events and Notifications in the Database
   * Migration Service User Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.CreateEventSubscriptionError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createEventSubscription(
    request: AwsDatabaseMigrationService.CreateEventSubscriptionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.CreateEventSubscriptionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateEventSubscription"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreateEventSubscriptionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.CreateEventSubscriptionError,
      },
      options,
    );
  }

  /**
   * Create Fleet Advisor Collector
   *
   * @remarks
   * End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web
   * Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the
   * Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor;
   * resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support.
   * Creates a Fleet Advisor collector using the specified parameters.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.CreateFleetAdvisorCollectorError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createFleetAdvisorCollector(
    request: AwsDatabaseMigrationService.CreateFleetAdvisorCollectorRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.CreateFleetAdvisorCollectorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateFleetAdvisorCollector"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreateFleetAdvisorCollectorSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.CreateFleetAdvisorCollectorError,
      },
      options,
    );
  }

  /**
   * Create Replication Instance
   *
   * @remarks
   * Creates the replication instance using the specified parameters. DMS requires that your account
   * have certain roles with appropriate permissions before you can create a replication instance.
   * For information on the required roles, see Creating the IAM Roles to Use With the CLI and DMS
   * API. For information on the required permissions, see IAM Permissions Needed to Use DMS. If you
   * don't specify a version when creating a replication instance, DMS will create the instance
   * using the default engine version. For information about the default engine version, see Release
   * Notes.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.CreateReplicationInstanceError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createReplicationInstance(
    request: AwsDatabaseMigrationService.CreateReplicationInstanceRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.CreateReplicationInstanceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateReplicationInstance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreateReplicationInstanceSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.CreateReplicationInstanceError,
      },
      options,
    );
  }

  /**
   * Create Replication Subnet Group
   *
   * @remarks
   * Creates a replication subnet group given a list of the subnet IDs in a VPC. The VPC needs to
   * have at least one subnet in at least two availability zones in the Amazon Web Services Region,
   * otherwise the service will throw a ReplicationSubnetGroupDoesNotCoverEnoughAZs exception. If a
   * replication subnet group exists in your Amazon Web Services account, the
   * CreateReplicationSubnetGroup action returns the following error message: The Replication Subnet
   * Group already exists. In this case, delete the existing replication subnet group. To do so, use
   * the DeleteReplicationSubnetGroup action. Optionally, choose Subnet groups in the DMS console,
   * then choose your subnet group. Next, choose Delete from Actions.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.CreateReplicationSubnetGroupError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createReplicationSubnetGroup(
    request: AwsDatabaseMigrationService.CreateReplicationSubnetGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.CreateReplicationSubnetGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateReplicationSubnetGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreateReplicationSubnetGroupSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.CreateReplicationSubnetGroupError,
      },
      options,
    );
  }

  /**
   * Create Replication Task
   *
   * @remarks
   * Creates a replication task using the specified parameters.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.CreateReplicationTaskError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createReplicationTask(
    request: AwsDatabaseMigrationService.CreateReplicationTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.CreateReplicationTaskError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateReplicationTask"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateReplicationTaskSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.CreateReplicationTaskError,
      },
      options,
    );
  }

  /**
   * Delete Certificate
   *
   * @remarks
   * Deletes the specified certificate.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.DeleteCertificateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteCertificate(
    request: AwsDatabaseMigrationService.DeleteCertificateRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.DeleteCertificateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteCertificate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteCertificateSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.DeleteCertificateError,
      },
      options,
    );
  }

  /**
   * Delete Connection
   *
   * @remarks
   * Deletes the connection between a replication instance and an endpoint.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.DeleteConnectionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteConnection(
    request: AwsDatabaseMigrationService.DeleteConnectionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.DeleteConnectionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteConnection"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteConnectionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.DeleteConnectionError,
      },
      options,
    );
  }

  /**
   * Delete Endpoint
   *
   * @remarks
   * Deletes the specified endpoint. All tasks associated with the endpoint must be deleted before
   * you can delete the endpoint.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.DeleteEndpointError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteEndpoint(
    request: AwsDatabaseMigrationService.DeleteEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.DeleteEndpointError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteEndpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteEndpointSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.DeleteEndpointError,
      },
      options,
    );
  }

  /**
   * Delete Event Subscription
   *
   * @remarks
   * Deletes an DMS event subscription.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.DeleteEventSubscriptionError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteEventSubscription(
    request: AwsDatabaseMigrationService.DeleteEventSubscriptionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.DeleteEventSubscriptionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteEventSubscription"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteEventSubscriptionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.DeleteEventSubscriptionError,
      },
      options,
    );
  }

  /**
   * Delete Fleet Advisor Collector
   *
   * @remarks
   * End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web
   * Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the
   * Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor;
   * resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support.
   * Deletes the specified Fleet Advisor collector.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.DeleteFleetAdvisorCollectorError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteFleetAdvisorCollector(
    request: AwsDatabaseMigrationService.DeleteFleetAdvisorCollectorRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.DeleteFleetAdvisorCollectorError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteFleetAdvisorCollector"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteFleetAdvisorCollectorSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.DeleteFleetAdvisorCollectorError,
      },
      options,
    );
  }

  /**
   * Delete Fleet Advisor Databases
   *
   * @remarks
   * End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web
   * Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the
   * Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor;
   * resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support.
   * Deletes the specified Fleet Advisor collector databases.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.DeleteFleetAdvisorDatabasesError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteFleetAdvisorDatabases(
    request: AwsDatabaseMigrationService.DeleteFleetAdvisorDatabasesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.DeleteFleetAdvisorDatabasesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteFleetAdvisorDatabases"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteFleetAdvisorDatabasesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.DeleteFleetAdvisorDatabasesError,
      },
      options,
    );
  }

  /**
   * Delete Replication Instance
   *
   * @remarks
   * Deletes the specified replication instance. You must delete any migration tasks that are
   * associated with the replication instance before you can delete it.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.DeleteReplicationInstanceError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteReplicationInstance(
    request: AwsDatabaseMigrationService.DeleteReplicationInstanceRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.DeleteReplicationInstanceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteReplicationInstance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteReplicationInstanceSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.DeleteReplicationInstanceError,
      },
      options,
    );
  }

  /**
   * Delete Replication Subnet Group
   *
   * @remarks
   * Deletes a subnet group.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.DeleteReplicationSubnetGroupError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteReplicationSubnetGroup(
    request: AwsDatabaseMigrationService.DeleteReplicationSubnetGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.DeleteReplicationSubnetGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteReplicationSubnetGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteReplicationSubnetGroupSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.DeleteReplicationSubnetGroupError,
      },
      options,
    );
  }

  /**
   * Delete Replication Task
   *
   * @remarks
   * Deletes the specified replication task.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.DeleteReplicationTaskError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteReplicationTask(
    request: AwsDatabaseMigrationService.DeleteReplicationTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.DeleteReplicationTaskError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteReplicationTask"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteReplicationTaskSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.DeleteReplicationTaskError,
      },
      options,
    );
  }

  /**
   * Delete Replication Task Assessment Run
   *
   * @remarks
   * Deletes the record of a single premigration assessment run. This operation removes all metadata
   * that DMS maintains about this assessment run. However, the operation leaves untouched all
   * information about this assessment run that is stored in your Amazon S3 bucket.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.DeleteReplicationTaskAssessmentRunError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteReplicationTaskAssessmentRun(
    request: AwsDatabaseMigrationService.DeleteReplicationTaskAssessmentRunRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.DeleteReplicationTaskAssessmentRunError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteReplicationTaskAssessmentRun"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteReplicationTaskAssessmentRunSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.DeleteReplicationTaskAssessmentRunError,
      },
      options,
    );
  }

  /**
   * Describe Account Attributes
   *
   * @remarks
   * Lists all of the DMS attributes for a customer account. These attributes include DMS quotas for
   * the account and a unique account identifier in a particular DMS region. DMS quotas include a
   * list of resource quotas supported by the account, such as the number of replication instances
   * allowed. The description for each resource quota, includes the quota name, current usage toward
   * that quota, and the quota's maximum value. DMS uses the unique account identifier to name each
   * artifact used by DMS in the given region. This command does not take any parameters.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeAccountAttributes(
    request: AwsDatabaseMigrationService.DescribeAccountAttributesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeAccountAttributes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeAccountAttributesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Applicable Individual Assessments
   *
   * @remarks
   * Provides a list of individual assessments that you can specify for a new premigration
   * assessment run, given one or more parameters. If you specify an existing migration task, this
   * operation provides the default individual assessments you can specify for that task. Otherwise,
   * the specified parameters model elements of a possible migration task on which to base a
   * premigration assessment run. To use these migration task modeling parameters, you must specify
   * an existing replication instance, a source database engine, a target database engine, and a
   * migration type. This combination of parameters potentially limits the default individual
   * assessments available for an assessment run created for a corresponding migration task. If you
   * specify no parameters, this operation provides a list of all possible individual assessments
   * that you can specify for an assessment run. If you specify any one of the task modeling
   * parameters, you must specify all of them or the operation cannot provide a list of individual
   * assessments. The only parameter that you can specify alone is for an existing migration task.
   * The specified task definition then determines the default list of individual assessments that
   * yo
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.DescribeApplicableIndividualAssessmentsError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeApplicableIndividualAssessments(
    request: AwsDatabaseMigrationService.DescribeApplicableIndividualAssessmentsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeApplicableIndividualAssessmentsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeApplicableIndividualAssessments"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeApplicableIndividualAssessmentsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.DescribeApplicableIndividualAssessmentsError,
      },
      options,
    );
  }

  /**
   * Describe Certificates
   *
   * @remarks
   * Provides a description of the certificate.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.DescribeCertificatesError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeCertificates(
    request: AwsDatabaseMigrationService.DescribeCertificatesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeCertificatesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeCertificates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeCertificatesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.DescribeCertificatesError,
      },
      options,
    );
  }

  /**
   * Describe Connections
   *
   * @remarks
   * Describes the status of the connections that have been made between the replication instance
   * and an endpoint. Connections are created when you test an endpoint.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.DescribeConnectionsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeConnections(
    request: AwsDatabaseMigrationService.DescribeConnectionsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeConnectionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeConnections"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeConnectionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.DescribeConnectionsError,
      },
      options,
    );
  }

  /**
   * Describe Endpoint Settings
   *
   * @remarks
   * Returns information about the possible endpoint settings available when you create an endpoint
   * for a specific database engine.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeEndpointSettings(
    request: AwsDatabaseMigrationService.DescribeEndpointSettingsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeEndpointSettings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeEndpointSettingsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Endpoint Types
   *
   * @remarks
   * Returns information about the type of endpoints available.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeEndpointTypes(
    request: AwsDatabaseMigrationService.DescribeEndpointTypesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeEndpointTypes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeEndpointTypesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Endpoints
   *
   * @remarks
   * Returns information about the endpoints for your account in the current region.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.DescribeEndpointsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeEndpoints(
    request: AwsDatabaseMigrationService.DescribeEndpointsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeEndpointsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeEndpoints"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeEndpointsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.DescribeEndpointsError,
      },
      options,
    );
  }

  /**
   * Describe Event Categories
   *
   * @remarks
   * Lists categories for all event source types, or, if specified, for a specified source type. You
   * can see a list of the event categories and source types in Working with Events and
   * Notifications in the Database Migration Service User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeEventCategories(
    request: AwsDatabaseMigrationService.DescribeEventCategoriesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeEventCategories"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeEventCategoriesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Event Subscriptions
   *
   * @remarks
   * Lists all the event subscriptions for a customer account. The description of a subscription
   * includes SubscriptionName, SNSTopicARN, CustomerID, SourceType, SourceID, CreationTime, and
   * Status. If you specify SubscriptionName, this action lists the description for that
   * subscription.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.DescribeEventSubscriptionsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeEventSubscriptions(
    request: AwsDatabaseMigrationService.DescribeEventSubscriptionsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeEventSubscriptionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeEventSubscriptions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeEventSubscriptionsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.DescribeEventSubscriptionsError,
      },
      options,
    );
  }

  /**
   * Describe Events
   *
   * @remarks
   * Lists events for a given source identifier and source type. You can also specify a start and
   * end time. For more information on DMS events, see Working with Events and Notifications in the
   * Database Migration Service User Guide.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeEvents(
    request: AwsDatabaseMigrationService.DescribeEventsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeEvents"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeEventsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Fleet Advisor Collectors
   *
   * @remarks
   * End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web
   * Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the
   * Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor;
   * resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support.
   * Returns a list of the Fleet Advisor collectors in your account.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.DescribeFleetAdvisorCollectorsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeFleetAdvisorCollectors(
    request: AwsDatabaseMigrationService.DescribeFleetAdvisorCollectorsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeFleetAdvisorCollectorsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeFleetAdvisorCollectors"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeFleetAdvisorCollectorsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.DescribeFleetAdvisorCollectorsError,
      },
      options,
    );
  }

  /**
   * Describe Fleet Advisor Databases
   *
   * @remarks
   * End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web
   * Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the
   * Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor;
   * resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support.
   * Returns a list of Fleet Advisor databases in your account.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.DescribeFleetAdvisorDatabasesError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeFleetAdvisorDatabases(
    request: AwsDatabaseMigrationService.DescribeFleetAdvisorDatabasesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeFleetAdvisorDatabasesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeFleetAdvisorDatabases"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeFleetAdvisorDatabasesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.DescribeFleetAdvisorDatabasesError,
      },
      options,
    );
  }

  /**
   * Describe Fleet Advisor Lsa Analysis
   *
   * @remarks
   * End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web
   * Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the
   * Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor;
   * resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support.
   * Provides descriptions of large-scale assessment (LSA) analyses produced by your Fleet Advisor
   * collectors.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.DescribeFleetAdvisorLsaAnalysisError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeFleetAdvisorLsaAnalysis(
    request: AwsDatabaseMigrationService.DescribeFleetAdvisorLsaAnalysisRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeFleetAdvisorLsaAnalysisError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeFleetAdvisorLsaAnalysis"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeFleetAdvisorLsaAnalysisSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.DescribeFleetAdvisorLsaAnalysisError,
      },
      options,
    );
  }

  /**
   * Describe Fleet Advisor Schema Object Summary
   *
   * @remarks
   * End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web
   * Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the
   * Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor;
   * resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support.
   * Provides descriptions of the schemas discovered by your Fleet Advisor collectors.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.DescribeFleetAdvisorSchemaObjectSummaryError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeFleetAdvisorSchemaObjectSummary(
    request: AwsDatabaseMigrationService.DescribeFleetAdvisorSchemaObjectSummaryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeFleetAdvisorSchemaObjectSummaryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeFleetAdvisorSchemaObjectSummary"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeFleetAdvisorSchemaObjectSummarySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.DescribeFleetAdvisorSchemaObjectSummaryError,
      },
      options,
    );
  }

  /**
   * Describe Fleet Advisor Schemas
   *
   * @remarks
   * End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web
   * Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the
   * Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor;
   * resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support.
   * Returns a list of schemas detected by Fleet Advisor Collectors in your account.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.DescribeFleetAdvisorSchemasError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeFleetAdvisorSchemas(
    request: AwsDatabaseMigrationService.DescribeFleetAdvisorSchemasRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeFleetAdvisorSchemasError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeFleetAdvisorSchemas"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeFleetAdvisorSchemasSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.DescribeFleetAdvisorSchemasError,
      },
      options,
    );
  }

  /**
   * Describe Orderable Replication Instances
   *
   * @remarks
   * Returns information about the replication instance types that can be created in the specified
   * region.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeOrderableReplicationInstances(
    request: AwsDatabaseMigrationService.DescribeOrderableReplicationInstancesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeOrderableReplicationInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeOrderableReplicationInstancesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: ApiError,
      },
      options,
    );
  }

  /**
   * Describe Pending Maintenance Actions
   *
   * @remarks
   * Returns a list of upcoming maintenance events for replication instances in your account in the
   * current Region.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.DescribePendingMaintenanceActionsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describePendingMaintenanceActions(
    request: AwsDatabaseMigrationService.DescribePendingMaintenanceActionsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.DescribePendingMaintenanceActionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribePendingMaintenanceActions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribePendingMaintenanceActionsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.DescribePendingMaintenanceActionsError,
      },
      options,
    );
  }

  /**
   * Describe Recommendation Limitations
   *
   * @remarks
   * End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web
   * Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the
   * Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor;
   * resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support.
   * Returns a paginated list of limitations for recommendations of target Amazon Web Services
   * engines.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.DescribeRecommendationLimitationsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeRecommendationLimitations(
    request: AwsDatabaseMigrationService.DescribeRecommendationLimitationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeRecommendationLimitationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeRecommendationLimitations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeRecommendationLimitationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.DescribeRecommendationLimitationsError,
      },
      options,
    );
  }

  /**
   * Describe Recommendations
   *
   * @remarks
   * End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web
   * Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the
   * Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor;
   * resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support.
   * Returns a paginated list of target engine recommendations for your source databases.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.DescribeRecommendationsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeRecommendations(
    request: AwsDatabaseMigrationService.DescribeRecommendationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeRecommendationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeRecommendations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeRecommendationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.DescribeRecommendationsError,
      },
      options,
    );
  }

  /**
   * Describe Refresh Schemas Status
   *
   * @remarks
   * Returns the status of the RefreshSchemas operation.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.DescribeRefreshSchemasStatusError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeRefreshSchemasStatus(
    request: AwsDatabaseMigrationService.DescribeRefreshSchemasStatusRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeRefreshSchemasStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeRefreshSchemasStatus"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeRefreshSchemasStatusSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.DescribeRefreshSchemasStatusError,
      },
      options,
    );
  }

  /**
   * Describe Replication Instance Task Logs
   *
   * @remarks
   * Returns information about the task logs for the specified task.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.DescribeReplicationInstanceTaskLogsError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeReplicationInstanceTaskLogs(
    request: AwsDatabaseMigrationService.DescribeReplicationInstanceTaskLogsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeReplicationInstanceTaskLogsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeReplicationInstanceTaskLogs"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeReplicationInstanceTaskLogsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.DescribeReplicationInstanceTaskLogsError,
      },
      options,
    );
  }

  /**
   * Describe Replication Instances
   *
   * @remarks
   * Returns information about replication instances for your account in the current region.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.DescribeReplicationInstancesError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeReplicationInstances(
    request: AwsDatabaseMigrationService.DescribeReplicationInstancesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeReplicationInstancesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeReplicationInstances"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeReplicationInstancesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.DescribeReplicationInstancesError,
      },
      options,
    );
  }

  /**
   * Describe Replication Subnet Groups
   *
   * @remarks
   * Returns information about the replication subnet groups.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.DescribeReplicationSubnetGroupsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeReplicationSubnetGroups(
    request: AwsDatabaseMigrationService.DescribeReplicationSubnetGroupsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeReplicationSubnetGroupsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeReplicationSubnetGroups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeReplicationSubnetGroupsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.DescribeReplicationSubnetGroupsError,
      },
      options,
    );
  }

  /**
   * Describe Replication Task Assessment Results
   *
   * @remarks
   * Returns the task assessment results from the Amazon S3 bucket that DMS creates in your Amazon
   * Web Services account. This action always returns the latest results. For more information about
   * DMS task assessments, see Creating a task assessment report in the Database Migration Service
   * User Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.DescribeReplicationTaskAssessmentResultsError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeReplicationTaskAssessmentResults(
    request: AwsDatabaseMigrationService.DescribeReplicationTaskAssessmentResultsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeReplicationTaskAssessmentResultsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeReplicationTaskAssessmentResults"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeReplicationTaskAssessmentResultsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.DescribeReplicationTaskAssessmentResultsError,
      },
      options,
    );
  }

  /**
   * Describe Replication Task Assessment Runs
   *
   * @remarks
   * Returns a paginated list of premigration assessment runs based on filter settings. These filter
   * settings can specify a combination of premigration assessment runs, migration tasks,
   * replication instances, and assessment run status values. This operation doesn't return
   * information about individual assessments. For this information, see the
   * DescribeReplicationTaskIndividualAssessments operation.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.DescribeReplicationTaskAssessmentRunsError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeReplicationTaskAssessmentRuns(
    request: AwsDatabaseMigrationService.DescribeReplicationTaskAssessmentRunsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeReplicationTaskAssessmentRunsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeReplicationTaskAssessmentRuns"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeReplicationTaskAssessmentRunsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.DescribeReplicationTaskAssessmentRunsError,
      },
      options,
    );
  }

  /**
   * Describe Replication Task Individual Assessments
   *
   * @remarks
   * Returns a paginated list of individual assessments based on filter settings. These filter
   * settings can specify a combination of premigration assessment runs, migration tasks, and
   * assessment status values.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.DescribeReplicationTaskIndividualAssessmentsError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeReplicationTaskIndividualAssessments(
    request: AwsDatabaseMigrationService.DescribeReplicationTaskIndividualAssessmentsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeReplicationTaskIndividualAssessmentsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeReplicationTaskIndividualAssessments"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeReplicationTaskIndividualAssessmentsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.DescribeReplicationTaskIndividualAssessmentsError,
      },
      options,
    );
  }

  /**
   * Describe Replication Tasks
   *
   * @remarks
   * Returns information about replication tasks for your account in the current region.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.DescribeReplicationTasksError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeReplicationTasks(
    request: AwsDatabaseMigrationService.DescribeReplicationTasksRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeReplicationTasksError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeReplicationTasks"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeReplicationTasksSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.DescribeReplicationTasksError,
      },
      options,
    );
  }

  /**
   * Describe Schemas
   *
   * @remarks
   * Returns information about the schema for the specified endpoint.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.DescribeSchemasError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeSchemas(
    request: AwsDatabaseMigrationService.DescribeSchemasRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeSchemasError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeSchemas"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeSchemasSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.DescribeSchemasError,
      },
      options,
    );
  }

  /**
   * Describe Table Statistics
   *
   * @remarks
   * Returns table statistics on the database migration task, including table name, rows inserted,
   * rows updated, and rows deleted. Note that the "last updated" column the DMS console only
   * indicates the time that DMS last updated the table statistics record for a table. It does not
   * indicate the time of the last update to the table.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.DescribeTableStatisticsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeTableStatistics(
    request: AwsDatabaseMigrationService.DescribeTableStatisticsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.DescribeTableStatisticsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeTableStatistics"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeTableStatisticsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.DescribeTableStatisticsError,
      },
      options,
    );
  }

  /**
   * Import Certificate
   *
   * @remarks
   * Uploads the specified certificate.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.ImportCertificateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  importCertificate(
    request: AwsDatabaseMigrationService.ImportCertificateRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.ImportCertificateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ImportCertificate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetImportCertificateSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.ImportCertificateError,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * Lists all metadata tags attached to an DMS resource, including replication instance, endpoint,
   * subnet group, and migration task. For more information, see Tag data type description.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.ListTagsForResourceError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listTagsForResource(
    request: AwsDatabaseMigrationService.ListTagsForResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.ListTagsForResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTagsForResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTagsForResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.ListTagsForResourceError,
      },
      options,
    );
  }

  /**
   * Modify Endpoint
   *
   * @remarks
   * Modifies the specified endpoint. For a MySQL source or target endpoint, don't explicitly
   * specify the database using the DatabaseName request parameter on the ModifyEndpoint API call.
   * Specifying DatabaseName when you modify a MySQL endpoint replicates all the task tables to this
   * single database. For MySQL endpoints, you specify the database only when you specify the schema
   * in the table-mapping rules of the DMS task.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.ModifyEndpointError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyEndpoint(
    request: AwsDatabaseMigrationService.ModifyEndpointRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.ModifyEndpointError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ModifyEndpoint"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetModifyEndpointSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.ModifyEndpointError,
      },
      options,
    );
  }

  /**
   * Modify Event Subscription
   *
   * @remarks
   * Modifies an existing DMS event notification subscription.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.ModifyEventSubscriptionError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyEventSubscription(
    request: AwsDatabaseMigrationService.ModifyEventSubscriptionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.ModifyEventSubscriptionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ModifyEventSubscription"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetModifyEventSubscriptionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.ModifyEventSubscriptionError,
      },
      options,
    );
  }

  /**
   * Modify Replication Instance
   *
   * @remarks
   * Modifies the replication instance to apply new settings. You can change one or more parameters
   * by specifying these parameters and the new values in the request. Some settings are applied
   * during the maintenance window.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.ModifyReplicationInstanceError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyReplicationInstance(
    request: AwsDatabaseMigrationService.ModifyReplicationInstanceRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.ModifyReplicationInstanceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ModifyReplicationInstance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetModifyReplicationInstanceSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.ModifyReplicationInstanceError,
      },
      options,
    );
  }

  /**
   * Modify Replication Subnet Group
   *
   * @remarks
   * Modifies the settings for the specified replication subnet group.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.ModifyReplicationSubnetGroupError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyReplicationSubnetGroup(
    request: AwsDatabaseMigrationService.ModifyReplicationSubnetGroupRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.ModifyReplicationSubnetGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ModifyReplicationSubnetGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetModifyReplicationSubnetGroupSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.ModifyReplicationSubnetGroupError,
      },
      options,
    );
  }

  /**
   * Modify Replication Task
   *
   * @remarks
   * Modifies the specified replication task. You can't modify the task endpoints. The task must be
   * stopped before you can modify it. For more information about DMS tasks, see Working with
   * Migration Tasks in the Database Migration Service User Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.ModifyReplicationTaskError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyReplicationTask(
    request: AwsDatabaseMigrationService.ModifyReplicationTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.ModifyReplicationTaskError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ModifyReplicationTask"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetModifyReplicationTaskSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.ModifyReplicationTaskError,
      },
      options,
    );
  }

  /**
   * Move Replication Task
   *
   * @remarks
   * Moves a replication task from its current replication instance to a different target
   * replication instance using the specified parameters. The target replication instance must be
   * created with the same or later DMS version as the current replication instance.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.MoveReplicationTaskError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  moveReplicationTask(
    request: AwsDatabaseMigrationService.MoveReplicationTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.MoveReplicationTaskError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#MoveReplicationTask"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetMoveReplicationTaskSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.MoveReplicationTaskError,
      },
      options,
    );
  }

  /**
   * Reboot Replication Instance
   *
   * @remarks
   * Reboots a replication instance. Rebooting results in a momentary outage, until the replication
   * instance becomes available again.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.RebootReplicationInstanceError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  rebootReplicationInstance(
    request: AwsDatabaseMigrationService.RebootReplicationInstanceRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.RebootReplicationInstanceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RebootReplicationInstance"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetRebootReplicationInstanceSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.RebootReplicationInstanceError,
      },
      options,
    );
  }

  /**
   * Refresh Schemas
   *
   * @remarks
   * Populates the schema for the specified endpoint. This is an asynchronous operation and can take
   * several minutes. You can check the status of this operation by calling the
   * DescribeRefreshSchemasStatus operation.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.RefreshSchemasError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  refreshSchemas(
    request: AwsDatabaseMigrationService.RefreshSchemasRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.RefreshSchemasError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RefreshSchemas"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRefreshSchemasSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.RefreshSchemasError,
      },
      options,
    );
  }

  /**
   * Reload Tables
   *
   * @remarks
   * Reloads the target database table with the source data. You can only use this operation with a
   * task in the RUNNING state, otherwise the service will throw an InvalidResourceStateFault
   * exception.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.ReloadTablesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  reloadTables(
    request: AwsDatabaseMigrationService.ReloadTablesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.ReloadTablesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ReloadTables"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetReloadTablesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.ReloadTablesError,
      },
      options,
    );
  }

  /**
   * Remove Tags From Resource
   *
   * @remarks
   * Removes metadata tags from an DMS resource, including replication instance, endpoint, subnet
   * group, and migration task. For more information, see Tag data type description.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.RemoveTagsFromResourceError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  removeTagsFromResource(
    request: AwsDatabaseMigrationService.RemoveTagsFromResourceRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.RemoveTagsFromResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RemoveTagsFromResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRemoveTagsFromResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.RemoveTagsFromResourceError,
      },
      options,
    );
  }

  /**
   * Run Fleet Advisor Lsa Analysis
   *
   * @remarks
   * End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web
   * Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the
   * Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor;
   * resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support. Runs
   * large-scale assessment (LSA) analysis on every Fleet Advisor collector in your account.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.RunFleetAdvisorLsaAnalysisError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  runFleetAdvisorLsaAnalysis(
    request: AwsDatabaseMigrationService.RunFleetAdvisorLsaAnalysisRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.RunFleetAdvisorLsaAnalysisError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RunFleetAdvisorLsaAnalysis"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetRunFleetAdvisorLsaAnalysisSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.RunFleetAdvisorLsaAnalysisError,
      },
      options,
    );
  }

  /**
   * Start Recommendations
   *
   * @remarks
   * End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web
   * Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the
   * Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor;
   * resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support.
   * Starts the analysis of your source database to provide recommendations of target engines. You
   * can create recommendations for multiple source databases using BatchStartRecommendations.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.StartRecommendationsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startRecommendations(
    request: AwsDatabaseMigrationService.StartRecommendationsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.StartRecommendationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartRecommendations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStartRecommendationsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.StartRecommendationsError,
      },
      options,
    );
  }

  /**
   * Start Replication Task
   *
   * @remarks
   * Starts the replication task. For more information about DMS tasks, see Working with Migration
   * Tasks in the Database Migration Service User Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.StartReplicationTaskError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startReplicationTask(
    request: AwsDatabaseMigrationService.StartReplicationTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.StartReplicationTaskError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartReplicationTask"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStartReplicationTaskSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.StartReplicationTaskError,
      },
      options,
    );
  }

  /**
   * Start Replication Task Assessment
   *
   * @remarks
   * Starts the replication task assessment for unsupported data types in the source database. You
   * can only use this operation for a task if the following conditions are true: The task must be
   * in the stopped state. The task must have successful connections to the source and target. If
   * either of these conditions are not met, an InvalidResourceStateFault error will result. For
   * information about DMS task assessments, see Creating a task assessment report in the Database
   * Migration Service User Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.StartReplicationTaskAssessmentError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startReplicationTaskAssessment(
    request: AwsDatabaseMigrationService.StartReplicationTaskAssessmentRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.StartReplicationTaskAssessmentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartReplicationTaskAssessment"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStartReplicationTaskAssessmentSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.StartReplicationTaskAssessmentError,
      },
      options,
    );
  }

  /**
   * Start Replication Task Assessment Run
   *
   * @remarks
   * Starts a new premigration assessment run for one or more individual assessments of a migration
   * task. The assessments that you can specify depend on the source and target database engine and
   * the migration type defined for the given task. To run this operation, your migration task must
   * already be created. After you run this operation, you can review the status of each individual
   * assessment. You can also run the migration task manually after the assessment run and its
   * individual assessments complete.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.StartReplicationTaskAssessmentRunError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startReplicationTaskAssessmentRun(
    request: AwsDatabaseMigrationService.StartReplicationTaskAssessmentRunRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.StartReplicationTaskAssessmentRunError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartReplicationTaskAssessmentRun"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStartReplicationTaskAssessmentRunSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.StartReplicationTaskAssessmentRunError,
      },
      options,
    );
  }

  /**
   * Stop Replication Task
   *
   * @remarks
   * Stops the replication task.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.StopReplicationTaskError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopReplicationTask(
    request: AwsDatabaseMigrationService.StopReplicationTaskRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.StopReplicationTaskError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StopReplicationTask"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStopReplicationTaskSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.StopReplicationTaskError,
      },
      options,
    );
  }

  /**
   * Test Connection
   *
   * @remarks
   * Tests the connection between the replication instance and the endpoint.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.TestConnectionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  testConnection(
    request: AwsDatabaseMigrationService.TestConnectionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.TestConnectionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#TestConnection"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetTestConnectionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.TestConnectionError,
      },
      options,
    );
  }

  /**
   * Update Subscriptions To Event Bridge
   *
   * @remarks
   * Migrates 10 active and enabled Amazon SNS subscriptions at a time and converts them to
   * corresponding Amazon EventBridge rules. By default, this operation migrates subscriptions only
   * when all your replication instance versions are 3.4.5 or higher. If any replication instances
   * are from versions earlier than 3.4.5, the operation raises an error and tells you to upgrade
   * these instances to version 3.4.5 or higher. To enable migration regardless of version, set the
   * Force option to true. However, if you don't upgrade instances earlier than version 3.4.5, some
   * types of events might not be available when you use Amazon EventBridge. To call this operation,
   * make sure that you have certain permissions added to your user account. For more information,
   * see Migrating event subscriptions to Amazon EventBridge in the Amazon Web Services Database
   * Migration Service User Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsDatabaseMigrationService.UpdateSubscriptionsToEventBridgeError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  updateSubscriptionsToEventBridge(
    request: AwsDatabaseMigrationService.UpdateSubscriptionsToEventBridgeRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDatabaseMigrationService.UpdateSubscriptionsToEventBridgeError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateSubscriptionsToEventBridge"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateSubscriptionsToEventBridgeSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDatabaseMigrationService.UpdateSubscriptionsToEventBridgeError,
      },
      options,
    );
  }
}

export namespace AwsDatabaseMigrationService {
  export type AddTagsToResourceRequest = {
    xAmzTarget: XAmzTarget;
  };

  export class AddTagsToResourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AddTagsToResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ApplyPendingMaintenanceActionRequest = {
    xAmzTarget: XAmzTargetApplyPendingMaintenanceAction;
  };

  export class ApplyPendingMaintenanceActionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ApplyPendingMaintenanceActionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type BatchStartRecommendationsRequestParams = {
    xAmzTarget: XAmzTargetBatchStartRecommendations;
  };

  export class BatchStartRecommendationsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<BatchStartRecommendationsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CancelReplicationTaskAssessmentRunRequest = {
    xAmzTarget: XAmzTargetCancelReplicationTaskAssessmentRun;
  };

  export class CancelReplicationTaskAssessmentRunError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CancelReplicationTaskAssessmentRunError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreateEndpointRequest = {
    xAmzTarget: XAmzTargetCreateEndpoint;
  };

  export class CreateEndpointError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateEndpointError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreateEventSubscriptionRequest = {
    xAmzTarget: XAmzTargetCreateEventSubscription;
  };

  export class CreateEventSubscriptionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateEventSubscriptionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreateFleetAdvisorCollectorRequestParams = {
    xAmzTarget: XAmzTargetCreateFleetAdvisorCollector;
  };

  export class CreateFleetAdvisorCollectorError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateFleetAdvisorCollectorError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreateReplicationInstanceRequest = {
    xAmzTarget: XAmzTargetCreateReplicationInstance;
  };

  export class CreateReplicationInstanceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateReplicationInstanceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreateReplicationSubnetGroupRequest = {
    xAmzTarget: XAmzTargetCreateReplicationSubnetGroup;
  };

  export class CreateReplicationSubnetGroupError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateReplicationSubnetGroupError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type CreateReplicationTaskRequest = {
    xAmzTarget: XAmzTargetCreateReplicationTask;
  };

  export class CreateReplicationTaskError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateReplicationTaskError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteCertificateRequest = {
    xAmzTarget: XAmzTargetDeleteCertificate;
  };

  export class DeleteCertificateError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCertificateError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteConnectionRequest = {
    xAmzTarget: XAmzTargetDeleteConnection;
  };

  export class DeleteConnectionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteConnectionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteEndpointRequest = {
    xAmzTarget: XAmzTargetDeleteEndpoint;
  };

  export class DeleteEndpointError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteEndpointError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteEventSubscriptionRequest = {
    xAmzTarget: XAmzTargetDeleteEventSubscription;
  };

  export class DeleteEventSubscriptionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteEventSubscriptionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteFleetAdvisorCollectorRequest = {
    xAmzTarget: XAmzTargetDeleteFleetAdvisorCollector;
  };

  export class DeleteFleetAdvisorCollectorError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error404", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteFleetAdvisorCollectorError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 404, kind: "error404", decode: { kind: "empty" } },
    ];
  }

  export type DeleteFleetAdvisorDatabasesRequestParams = {
    xAmzTarget: XAmzTargetDeleteFleetAdvisorDatabases;
  };

  export class DeleteFleetAdvisorDatabasesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteFleetAdvisorDatabasesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteReplicationInstanceRequest = {
    xAmzTarget: XAmzTargetDeleteReplicationInstance;
  };

  export class DeleteReplicationInstanceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteReplicationInstanceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteReplicationSubnetGroupRequest = {
    xAmzTarget: XAmzTargetDeleteReplicationSubnetGroup;
  };

  export class DeleteReplicationSubnetGroupError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteReplicationSubnetGroupError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteReplicationTaskRequest = {
    xAmzTarget: XAmzTargetDeleteReplicationTask;
  };

  export class DeleteReplicationTaskError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteReplicationTaskError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteReplicationTaskAssessmentRunRequest = {
    xAmzTarget: XAmzTargetDeleteReplicationTaskAssessmentRun;
  };

  export class DeleteReplicationTaskAssessmentRunError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteReplicationTaskAssessmentRunError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeAccountAttributesRequest = {
    xAmzTarget: XAmzTargetDescribeAccountAttributes;
  };

  export type DescribeApplicableIndividualAssessmentsRequest = {
    xAmzTarget: XAmzTargetDescribeApplicableIndividualAssessments;
  };

  export class DescribeApplicableIndividualAssessmentsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeApplicableIndividualAssessmentsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeCertificatesRequest = {
    xAmzTarget: XAmzTargetDescribeCertificates;
  };

  export class DescribeCertificatesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeCertificatesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeConnectionsRequest = {
    xAmzTarget: XAmzTargetDescribeConnections;
  };

  export class DescribeConnectionsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeConnectionsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeEndpointSettingsRequest = {
    xAmzTarget: XAmzTargetDescribeEndpointSettings;
  };

  export type DescribeEndpointTypesRequest = {
    xAmzTarget: XAmzTargetDescribeEndpointTypes;
  };

  export type DescribeEndpointsRequest = {
    xAmzTarget: XAmzTargetDescribeEndpoints;
  };

  export class DescribeEndpointsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeEndpointsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeEventCategoriesRequest = {
    xAmzTarget: XAmzTargetDescribeEventCategories;
  };

  export type DescribeEventSubscriptionsRequest = {
    xAmzTarget: XAmzTargetDescribeEventSubscriptions;
  };

  export class DescribeEventSubscriptionsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeEventSubscriptionsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeEventsRequest = {
    xAmzTarget: XAmzTargetDescribeEvents;
  };

  export type DescribeFleetAdvisorCollectorsRequestParams = {
    xAmzTarget: XAmzTargetDescribeFleetAdvisorCollectors;
  };

  export class DescribeFleetAdvisorCollectorsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeFleetAdvisorCollectorsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeFleetAdvisorDatabasesRequestParams = {
    xAmzTarget: XAmzTargetDescribeFleetAdvisorDatabases;
  };

  export class DescribeFleetAdvisorDatabasesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeFleetAdvisorDatabasesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeFleetAdvisorLsaAnalysisRequestParams = {
    xAmzTarget: XAmzTargetDescribeFleetAdvisorLsaAnalysis;
  };

  export class DescribeFleetAdvisorLsaAnalysisError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeFleetAdvisorLsaAnalysisError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeFleetAdvisorSchemaObjectSummaryRequestParams = {
    xAmzTarget: XAmzTargetDescribeFleetAdvisorSchemaObjectSummary;
  };

  export class DescribeFleetAdvisorSchemaObjectSummaryError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeFleetAdvisorSchemaObjectSummaryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeFleetAdvisorSchemasRequestParams = {
    xAmzTarget: XAmzTargetDescribeFleetAdvisorSchemas;
  };

  export class DescribeFleetAdvisorSchemasError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeFleetAdvisorSchemasError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeOrderableReplicationInstancesRequest = {
    xAmzTarget: XAmzTargetDescribeOrderableReplicationInstances;
  };

  export type DescribePendingMaintenanceActionsRequest = {
    xAmzTarget: XAmzTargetDescribePendingMaintenanceActions;
  };

  export class DescribePendingMaintenanceActionsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribePendingMaintenanceActionsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeRecommendationLimitationsRequestParams = {
    xAmzTarget: XAmzTargetDescribeRecommendationLimitations;
  };

  export class DescribeRecommendationLimitationsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeRecommendationLimitationsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeRecommendationsRequestParams = {
    xAmzTarget: XAmzTargetDescribeRecommendations;
  };

  export class DescribeRecommendationsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeRecommendationsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeRefreshSchemasStatusRequest = {
    xAmzTarget: XAmzTargetDescribeRefreshSchemasStatus;
  };

  export class DescribeRefreshSchemasStatusError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeRefreshSchemasStatusError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeReplicationInstanceTaskLogsRequest = {
    xAmzTarget: XAmzTargetDescribeReplicationInstanceTaskLogs;
  };

  export class DescribeReplicationInstanceTaskLogsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeReplicationInstanceTaskLogsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeReplicationInstancesRequest = {
    xAmzTarget: XAmzTargetDescribeReplicationInstances;
  };

  export class DescribeReplicationInstancesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeReplicationInstancesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeReplicationSubnetGroupsRequest = {
    xAmzTarget: XAmzTargetDescribeReplicationSubnetGroups;
  };

  export class DescribeReplicationSubnetGroupsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeReplicationSubnetGroupsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeReplicationTaskAssessmentResultsRequest = {
    xAmzTarget: XAmzTargetDescribeReplicationTaskAssessmentResults;
  };

  export class DescribeReplicationTaskAssessmentResultsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeReplicationTaskAssessmentResultsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeReplicationTaskAssessmentRunsRequest = {
    xAmzTarget: XAmzTargetDescribeReplicationTaskAssessmentRuns;
  };

  export class DescribeReplicationTaskAssessmentRunsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeReplicationTaskAssessmentRunsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeReplicationTaskIndividualAssessmentsRequest = {
    xAmzTarget: XAmzTargetDescribeReplicationTaskIndividualAssessments;
  };

  export class DescribeReplicationTaskIndividualAssessmentsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeReplicationTaskIndividualAssessmentsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeReplicationTasksRequest = {
    xAmzTarget: XAmzTargetDescribeReplicationTasks;
  };

  export class DescribeReplicationTasksError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeReplicationTasksError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeSchemasRequest = {
    xAmzTarget: XAmzTargetDescribeSchemas;
  };

  export class DescribeSchemasError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeSchemasError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeTableStatisticsRequest = {
    xAmzTarget: XAmzTargetDescribeTableStatistics;
  };

  export class DescribeTableStatisticsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeTableStatisticsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ImportCertificateRequest = {
    xAmzTarget: XAmzTargetImportCertificate;
  };

  export class ImportCertificateError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ImportCertificateError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListTagsForResourceRequest = {
    xAmzTarget: XAmzTargetListTagsForResource;
  };

  export class ListTagsForResourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ModifyEndpointRequest = {
    xAmzTarget: XAmzTargetModifyEndpoint;
  };

  export class ModifyEndpointError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyEndpointError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ModifyEventSubscriptionRequest = {
    xAmzTarget: XAmzTargetModifyEventSubscription;
  };

  export class ModifyEventSubscriptionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyEventSubscriptionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ModifyReplicationInstanceRequest = {
    xAmzTarget: XAmzTargetModifyReplicationInstance;
  };

  export class ModifyReplicationInstanceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyReplicationInstanceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ModifyReplicationSubnetGroupRequest = {
    xAmzTarget: XAmzTargetModifyReplicationSubnetGroup;
  };

  export class ModifyReplicationSubnetGroupError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyReplicationSubnetGroupError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ModifyReplicationTaskRequest = {
    xAmzTarget: XAmzTargetModifyReplicationTask;
  };

  export class ModifyReplicationTaskError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyReplicationTaskError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type MoveReplicationTaskRequest = {
    xAmzTarget: XAmzTargetMoveReplicationTask;
  };

  export class MoveReplicationTaskError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<MoveReplicationTaskError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RebootReplicationInstanceRequest = {
    xAmzTarget: XAmzTargetRebootReplicationInstance;
  };

  export class RebootReplicationInstanceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RebootReplicationInstanceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RefreshSchemasRequest = {
    xAmzTarget: XAmzTargetRefreshSchemas;
  };

  export class RefreshSchemasError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RefreshSchemasError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ReloadTablesRequest = {
    xAmzTarget: XAmzTargetReloadTables;
  };

  export class ReloadTablesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ReloadTablesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RemoveTagsFromResourceRequest = {
    xAmzTarget: XAmzTargetRemoveTagsFromResource;
  };

  export class RemoveTagsFromResourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RemoveTagsFromResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RunFleetAdvisorLsaAnalysisRequest = {
    xAmzTarget: XAmzTargetRunFleetAdvisorLsaAnalysis;
  };

  export class RunFleetAdvisorLsaAnalysisError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RunFleetAdvisorLsaAnalysisError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartRecommendationsRequestParams = {
    xAmzTarget: XAmzTargetStartRecommendations;
  };

  export class StartRecommendationsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartRecommendationsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartReplicationTaskRequest = {
    xAmzTarget: XAmzTargetStartReplicationTask;
  };

  export class StartReplicationTaskError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartReplicationTaskError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartReplicationTaskAssessmentRequest = {
    xAmzTarget: XAmzTargetStartReplicationTaskAssessment;
  };

  export class StartReplicationTaskAssessmentError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartReplicationTaskAssessmentError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartReplicationTaskAssessmentRunRequest = {
    xAmzTarget: XAmzTargetStartReplicationTaskAssessmentRun;
  };

  export class StartReplicationTaskAssessmentRunError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartReplicationTaskAssessmentRunError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StopReplicationTaskRequest = {
    xAmzTarget: XAmzTargetStopReplicationTask;
  };

  export class StopReplicationTaskError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StopReplicationTaskError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type TestConnectionRequest = {
    xAmzTarget: XAmzTargetTestConnection;
  };

  export class TestConnectionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<TestConnectionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type UpdateSubscriptionsToEventBridgeRequest = {
    xAmzTarget: XAmzTargetUpdateSubscriptionsToEventBridge;
  };

  export class UpdateSubscriptionsToEventBridgeError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSubscriptionsToEventBridgeError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
