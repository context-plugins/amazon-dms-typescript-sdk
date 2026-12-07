export { AmazonDmsClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { AwsDatabaseMigrationService } from "./resources/aws-database-migration-service.js";
export { DataMigrationApi } from "./resources/data-migration-api.js";
export { DataProviderApi } from "./resources/data-provider-api.js";
export { Endpoints } from "./resources/endpoints.js";
export { InstanceProfileApi } from "./resources/instance-profile-api.js";
export { MetadataModelAssessment } from "./resources/metadata-model-assessment.js";
export { MetadataModelConversion } from "./resources/metadata-model-conversion.js";
export { MetadataModelCreation } from "./resources/metadata-model-creation.js";
export { MigrationProjectApi } from "./resources/migration-project-api.js";
export { Operations } from "./resources/operations.js";
export { ReplicationApi } from "./resources/replication-api.js";
export { ReplicationConfigApi } from "./resources/replication-config-api.js";
export { ReplicationInstances } from "./resources/replication-instances.js";
export { ReplicationTasks } from "./resources/replication-tasks.js";

export { accessDeniedFaultSchema, type AccessDeniedFault } from "./models/access-denied-fault.js";
export {
  accessDeniedFaultErrorSchema,
  type AccessDeniedFaultError,
} from "./models/access-denied-fault-error.js";
export { accountQuotaSchema, type AccountQuota } from "./models/account-quota.js";
export {
  addTagsToResourceMessageSchema,
  type AddTagsToResourceMessage,
} from "./models/add-tags-to-resource-message.js";
export {
  applyPendingMaintenanceActionMessageSchema,
  type ApplyPendingMaintenanceActionMessage,
} from "./models/apply-pending-maintenance-action-message.js";
export {
  applyPendingMaintenanceActionResponseSchema,
  type ApplyPendingMaintenanceActionResponse,
} from "./models/apply-pending-maintenance-action-response.js";
export { AssessmentReportType, assessmentReportTypeSchema } from "./models/assessment-report-type.js";
export { AuthMechanism, authMechanismSchema } from "./models/auth-mechanism.js";
export {
  AuthMechanismAwsDatabaseMigrationServiceDataProviderApi,
  authMechanismAwsDatabaseMigrationServiceDataProviderApiSchema,
} from "./models/auth-mechanism-aws-database-migration-service-data-provider-api.js";
export { AuthType, authTypeSchema } from "./models/auth-type.js";
export {
  AuthTypeAwsDatabaseMigrationServiceDataProviderApi,
  authTypeAwsDatabaseMigrationServiceDataProviderApiSchema,
} from "./models/auth-type-aws-database-migration-service-data-provider-api.js";
export { AuthTypeRedisSettings, authTypeRedisSettingsSchema } from "./models/auth-type-redis-settings.js";
export { AuthenticationMethod, authenticationMethodSchema } from "./models/authentication-method.js";
export {
  AuthenticationMethodMicrosoftSqlServerSettings,
  authenticationMethodMicrosoftSqlServerSettingsSchema,
} from "./models/authentication-method-microsoft-sql-server-settings.js";
export {
  AuthenticationMethodOracleSettings,
  authenticationMethodOracleSettingsSchema,
} from "./models/authentication-method-oracle-settings.js";
export { availabilityZoneSchema, type AvailabilityZone } from "./models/availability-zone.js";
export {
  batchStartRecommendationsErrorEntrySchema,
  type BatchStartRecommendationsErrorEntry,
} from "./models/batch-start-recommendations-error-entry.js";
export {
  batchStartRecommendationsRequestSchema,
  type BatchStartRecommendationsRequest,
} from "./models/batch-start-recommendations-request.js";
export {
  batchStartRecommendationsResponseSchema,
  type BatchStartRecommendationsResponse,
} from "./models/batch-start-recommendations-response.js";
export {
  cancelMetadataModelConversionMessageSchema,
  type CancelMetadataModelConversionMessage,
} from "./models/cancel-metadata-model-conversion-message.js";
export {
  cancelMetadataModelConversionResponseSchema,
  type CancelMetadataModelConversionResponse,
} from "./models/cancel-metadata-model-conversion-response.js";
export {
  cancelMetadataModelCreationMessageSchema,
  type CancelMetadataModelCreationMessage,
} from "./models/cancel-metadata-model-creation-message.js";
export {
  cancelMetadataModelCreationResponseSchema,
  type CancelMetadataModelCreationResponse,
} from "./models/cancel-metadata-model-creation-response.js";
export {
  cancelReplicationTaskAssessmentRunMessageSchema,
  type CancelReplicationTaskAssessmentRunMessage,
} from "./models/cancel-replication-task-assessment-run-message.js";
export {
  cancelReplicationTaskAssessmentRunResponseSchema,
  type CancelReplicationTaskAssessmentRunResponse,
} from "./models/cancel-replication-task-assessment-run-response.js";
export { CannedAclForObjects, cannedAclForObjectsSchema } from "./models/canned-acl-for-objects.js";
export { certificateSchema, type Certificate } from "./models/certificate.js";
export { CharLengthSemantics, charLengthSemanticsSchema } from "./models/char-length-semantics.js";
export { collectorHealthCheckSchema, type CollectorHealthCheck } from "./models/collector-health-check.js";
export {
  collectorNotFoundFaultSchema,
  type CollectorNotFoundFault,
} from "./models/collector-not-found-fault.js";
export {
  collectorNotFoundFaultErrorSchema,
  type CollectorNotFoundFaultError,
} from "./models/collector-not-found-fault-error.js";
export { collectorResponseSchema, type CollectorResponse } from "./models/collector-response.js";
export {
  collectorShortInfoResponseSchema,
  type CollectorShortInfoResponse,
} from "./models/collector-short-info-response.js";
export { CollectorStatus, collectorStatusSchema } from "./models/collector-status.js";
export { CompressionType, compressionTypeSchema } from "./models/compression-type.js";
export { computeConfigSchema, type ComputeConfig } from "./models/compute-config.js";
export { connectionSchema, type Connection } from "./models/connection.js";
export {
  createDataMigrationMessageSchema,
  type CreateDataMigrationMessage,
} from "./models/create-data-migration-message.js";
export {
  createDataMigrationResponseSchema,
  type CreateDataMigrationResponse,
} from "./models/create-data-migration-response.js";
export {
  createDataProviderMessageSchema,
  type CreateDataProviderMessage,
} from "./models/create-data-provider-message.js";
export {
  createDataProviderResponseSchema,
  type CreateDataProviderResponse,
} from "./models/create-data-provider-response.js";
export { createEndpointMessageSchema, type CreateEndpointMessage } from "./models/create-endpoint-message.js";
export {
  createEndpointResponseSchema,
  type CreateEndpointResponse,
} from "./models/create-endpoint-response.js";
export {
  createEventSubscriptionMessageSchema,
  type CreateEventSubscriptionMessage,
} from "./models/create-event-subscription-message.js";
export {
  createEventSubscriptionResponseSchema,
  type CreateEventSubscriptionResponse,
} from "./models/create-event-subscription-response.js";
export {
  createFleetAdvisorCollectorRequestSchema,
  type CreateFleetAdvisorCollectorRequest,
} from "./models/create-fleet-advisor-collector-request.js";
export {
  createFleetAdvisorCollectorResponseSchema,
  type CreateFleetAdvisorCollectorResponse,
} from "./models/create-fleet-advisor-collector-response.js";
export {
  createInstanceProfileMessageSchema,
  type CreateInstanceProfileMessage,
} from "./models/create-instance-profile-message.js";
export {
  createInstanceProfileResponseSchema,
  type CreateInstanceProfileResponse,
} from "./models/create-instance-profile-response.js";
export {
  createMigrationProjectMessageSchema,
  type CreateMigrationProjectMessage,
} from "./models/create-migration-project-message.js";
export {
  createMigrationProjectResponseSchema,
  type CreateMigrationProjectResponse,
} from "./models/create-migration-project-response.js";
export {
  createReplicationConfigMessageSchema,
  type CreateReplicationConfigMessage,
} from "./models/create-replication-config-message.js";
export {
  createReplicationConfigResponseSchema,
  type CreateReplicationConfigResponse,
} from "./models/create-replication-config-response.js";
export {
  createReplicationInstanceMessageSchema,
  type CreateReplicationInstanceMessage,
} from "./models/create-replication-instance-message.js";
export {
  createReplicationInstanceResponseSchema,
  type CreateReplicationInstanceResponse,
} from "./models/create-replication-instance-response.js";
export {
  createReplicationSubnetGroupMessageSchema,
  type CreateReplicationSubnetGroupMessage,
} from "./models/create-replication-subnet-group-message.js";
export {
  createReplicationSubnetGroupResponseSchema,
  type CreateReplicationSubnetGroupResponse,
} from "./models/create-replication-subnet-group-response.js";
export {
  createReplicationTaskMessageSchema,
  type CreateReplicationTaskMessage,
} from "./models/create-replication-task-message.js";
export {
  createReplicationTaskResponseSchema,
  type CreateReplicationTaskResponse,
} from "./models/create-replication-task-response.js";
export { DataFormat, dataFormatSchema } from "./models/data-format.js";
export { dataMigrationSchema, type DataMigration } from "./models/data-migration.js";
export { dataMigrationSettingsSchema, type DataMigrationSettings } from "./models/data-migration-settings.js";
export {
  dataMigrationStatisticsSchema,
  type DataMigrationStatistics,
} from "./models/data-migration-statistics.js";
export { DataMigrationType, dataMigrationTypeSchema } from "./models/data-migration-type.js";
export {
  DataMigrationTypeDataMigration,
  dataMigrationTypeDataMigrationSchema,
} from "./models/data-migration-type-data-migration.js";
export {
  DataMigrationTypeModifyDataMigrationMessage,
  dataMigrationTypeModifyDataMigrationMessageSchema,
} from "./models/data-migration-type-modify-data-migration-message.js";
export { dataProviderSchema, type DataProvider } from "./models/data-provider.js";
export {
  dataProviderDescriptorSchema,
  type DataProviderDescriptor,
} from "./models/data-provider-descriptor.js";
export {
  dataProviderDescriptorDefinitionSchema,
  type DataProviderDescriptorDefinition,
} from "./models/data-provider-descriptor-definition.js";
export { dataProviderSettingsSchema, type DataProviderSettings } from "./models/data-provider-settings.js";
export {
  databaseInstanceSoftwareDetailsResponseSchema,
  type DatabaseInstanceSoftwareDetailsResponse,
} from "./models/database-instance-software-details-response.js";
export { DatabaseMode, databaseModeSchema } from "./models/database-mode.js";
export { databaseResponseSchema, type DatabaseResponse } from "./models/database-response.js";
export {
  databaseShortInfoResponseSchema,
  type DatabaseShortInfoResponse,
} from "./models/database-short-info-response.js";
export { DatePartitionDelimiter, datePartitionDelimiterSchema } from "./models/date-partition-delimiter.js";
export { DatePartitionSequence, datePartitionSequenceSchema } from "./models/date-partition-sequence.js";
export { defaultErrorDetailsSchema, type DefaultErrorDetails } from "./models/default-error-details.js";
export {
  deleteCertificateMessageSchema,
  type DeleteCertificateMessage,
} from "./models/delete-certificate-message.js";
export {
  deleteCertificateResponseSchema,
  type DeleteCertificateResponse,
} from "./models/delete-certificate-response.js";
export {
  deleteCollectorRequestSchema,
  type DeleteCollectorRequest,
} from "./models/delete-collector-request.js";
export {
  deleteConnectionMessageSchema,
  type DeleteConnectionMessage,
} from "./models/delete-connection-message.js";
export {
  deleteConnectionResponseSchema,
  type DeleteConnectionResponse,
} from "./models/delete-connection-response.js";
export {
  deleteDataMigrationMessageSchema,
  type DeleteDataMigrationMessage,
} from "./models/delete-data-migration-message.js";
export {
  deleteDataMigrationResponseSchema,
  type DeleteDataMigrationResponse,
} from "./models/delete-data-migration-response.js";
export {
  deleteDataProviderMessageSchema,
  type DeleteDataProviderMessage,
} from "./models/delete-data-provider-message.js";
export {
  deleteDataProviderResponseSchema,
  type DeleteDataProviderResponse,
} from "./models/delete-data-provider-response.js";
export { deleteEndpointMessageSchema, type DeleteEndpointMessage } from "./models/delete-endpoint-message.js";
export {
  deleteEndpointResponseSchema,
  type DeleteEndpointResponse,
} from "./models/delete-endpoint-response.js";
export {
  deleteEventSubscriptionMessageSchema,
  type DeleteEventSubscriptionMessage,
} from "./models/delete-event-subscription-message.js";
export {
  deleteEventSubscriptionResponseSchema,
  type DeleteEventSubscriptionResponse,
} from "./models/delete-event-subscription-response.js";
export {
  deleteFleetAdvisorDatabasesRequestSchema,
  type DeleteFleetAdvisorDatabasesRequest,
} from "./models/delete-fleet-advisor-databases-request.js";
export {
  deleteFleetAdvisorDatabasesResponseSchema,
  type DeleteFleetAdvisorDatabasesResponse,
} from "./models/delete-fleet-advisor-databases-response.js";
export {
  deleteInstanceProfileMessageSchema,
  type DeleteInstanceProfileMessage,
} from "./models/delete-instance-profile-message.js";
export {
  deleteInstanceProfileResponseSchema,
  type DeleteInstanceProfileResponse,
} from "./models/delete-instance-profile-response.js";
export {
  deleteMigrationProjectMessageSchema,
  type DeleteMigrationProjectMessage,
} from "./models/delete-migration-project-message.js";
export {
  deleteMigrationProjectResponseSchema,
  type DeleteMigrationProjectResponse,
} from "./models/delete-migration-project-response.js";
export {
  deleteReplicationConfigMessageSchema,
  type DeleteReplicationConfigMessage,
} from "./models/delete-replication-config-message.js";
export {
  deleteReplicationConfigResponseSchema,
  type DeleteReplicationConfigResponse,
} from "./models/delete-replication-config-response.js";
export {
  deleteReplicationInstanceMessageSchema,
  type DeleteReplicationInstanceMessage,
} from "./models/delete-replication-instance-message.js";
export {
  deleteReplicationInstanceResponseSchema,
  type DeleteReplicationInstanceResponse,
} from "./models/delete-replication-instance-response.js";
export {
  deleteReplicationSubnetGroupMessageSchema,
  type DeleteReplicationSubnetGroupMessage,
} from "./models/delete-replication-subnet-group-message.js";
export {
  deleteReplicationTaskAssessmentRunMessageSchema,
  type DeleteReplicationTaskAssessmentRunMessage,
} from "./models/delete-replication-task-assessment-run-message.js";
export {
  deleteReplicationTaskAssessmentRunResponseSchema,
  type DeleteReplicationTaskAssessmentRunResponse,
} from "./models/delete-replication-task-assessment-run-response.js";
export {
  deleteReplicationTaskMessageSchema,
  type DeleteReplicationTaskMessage,
} from "./models/delete-replication-task-message.js";
export {
  deleteReplicationTaskResponseSchema,
  type DeleteReplicationTaskResponse,
} from "./models/delete-replication-task-response.js";
export {
  describeAccountAttributesResponseSchema,
  type DescribeAccountAttributesResponse,
} from "./models/describe-account-attributes-response.js";
export {
  describeApplicableIndividualAssessmentsMessageSchema,
  type DescribeApplicableIndividualAssessmentsMessage,
} from "./models/describe-applicable-individual-assessments-message.js";
export {
  describeApplicableIndividualAssessmentsResponseSchema,
  type DescribeApplicableIndividualAssessmentsResponse,
} from "./models/describe-applicable-individual-assessments-response.js";
export {
  describeCertificatesMessageSchema,
  type DescribeCertificatesMessage,
} from "./models/describe-certificates-message.js";
export {
  describeCertificatesResponseSchema,
  type DescribeCertificatesResponse,
} from "./models/describe-certificates-response.js";
export {
  describeConnectionsMessageSchema,
  type DescribeConnectionsMessage,
} from "./models/describe-connections-message.js";
export {
  describeConnectionsResponseSchema,
  type DescribeConnectionsResponse,
} from "./models/describe-connections-response.js";
export {
  describeConversionConfigurationMessageSchema,
  type DescribeConversionConfigurationMessage,
} from "./models/describe-conversion-configuration-message.js";
export {
  describeConversionConfigurationResponseSchema,
  type DescribeConversionConfigurationResponse,
} from "./models/describe-conversion-configuration-response.js";
export {
  describeDataMigrationsMessageSchema,
  type DescribeDataMigrationsMessage,
} from "./models/describe-data-migrations-message.js";
export {
  describeDataMigrationsResponseSchema,
  type DescribeDataMigrationsResponse,
} from "./models/describe-data-migrations-response.js";
export {
  describeDataProvidersMessageSchema,
  type DescribeDataProvidersMessage,
} from "./models/describe-data-providers-message.js";
export {
  describeDataProvidersResponseSchema,
  type DescribeDataProvidersResponse,
} from "./models/describe-data-providers-response.js";
export {
  describeEndpointSettingsMessageSchema,
  type DescribeEndpointSettingsMessage,
} from "./models/describe-endpoint-settings-message.js";
export {
  describeEndpointSettingsResponseSchema,
  type DescribeEndpointSettingsResponse,
} from "./models/describe-endpoint-settings-response.js";
export {
  describeEndpointTypesMessageSchema,
  type DescribeEndpointTypesMessage,
} from "./models/describe-endpoint-types-message.js";
export {
  describeEndpointTypesResponseSchema,
  type DescribeEndpointTypesResponse,
} from "./models/describe-endpoint-types-response.js";
export {
  describeEndpointsMessageSchema,
  type DescribeEndpointsMessage,
} from "./models/describe-endpoints-message.js";
export {
  describeEndpointsResponseSchema,
  type DescribeEndpointsResponse,
} from "./models/describe-endpoints-response.js";
export {
  describeEngineVersionsMessageSchema,
  type DescribeEngineVersionsMessage,
} from "./models/describe-engine-versions-message.js";
export {
  describeEngineVersionsResponseSchema,
  type DescribeEngineVersionsResponse,
} from "./models/describe-engine-versions-response.js";
export {
  describeEventCategoriesMessageSchema,
  type DescribeEventCategoriesMessage,
} from "./models/describe-event-categories-message.js";
export {
  describeEventCategoriesResponseSchema,
  type DescribeEventCategoriesResponse,
} from "./models/describe-event-categories-response.js";
export {
  describeEventSubscriptionsMessageSchema,
  type DescribeEventSubscriptionsMessage,
} from "./models/describe-event-subscriptions-message.js";
export {
  describeEventSubscriptionsResponseSchema,
  type DescribeEventSubscriptionsResponse,
} from "./models/describe-event-subscriptions-response.js";
export { describeEventsMessageSchema, type DescribeEventsMessage } from "./models/describe-events-message.js";
export {
  describeEventsResponseSchema,
  type DescribeEventsResponse,
} from "./models/describe-events-response.js";
export {
  describeExtensionPackAssociationsMessageSchema,
  type DescribeExtensionPackAssociationsMessage,
} from "./models/describe-extension-pack-associations-message.js";
export {
  describeExtensionPackAssociationsResponseSchema,
  type DescribeExtensionPackAssociationsResponse,
} from "./models/describe-extension-pack-associations-response.js";
export {
  describeFleetAdvisorCollectorsRequestSchema,
  type DescribeFleetAdvisorCollectorsRequest,
} from "./models/describe-fleet-advisor-collectors-request.js";
export {
  describeFleetAdvisorCollectorsResponseSchema,
  type DescribeFleetAdvisorCollectorsResponse,
} from "./models/describe-fleet-advisor-collectors-response.js";
export {
  describeFleetAdvisorDatabasesRequestSchema,
  type DescribeFleetAdvisorDatabasesRequest,
} from "./models/describe-fleet-advisor-databases-request.js";
export {
  describeFleetAdvisorDatabasesResponseSchema,
  type DescribeFleetAdvisorDatabasesResponse,
} from "./models/describe-fleet-advisor-databases-response.js";
export {
  describeFleetAdvisorLsaAnalysisRequestSchema,
  type DescribeFleetAdvisorLsaAnalysisRequest,
} from "./models/describe-fleet-advisor-lsa-analysis-request.js";
export {
  describeFleetAdvisorLsaAnalysisResponseSchema,
  type DescribeFleetAdvisorLsaAnalysisResponse,
} from "./models/describe-fleet-advisor-lsa-analysis-response.js";
export {
  describeFleetAdvisorSchemaObjectSummaryRequestSchema,
  type DescribeFleetAdvisorSchemaObjectSummaryRequest,
} from "./models/describe-fleet-advisor-schema-object-summary-request.js";
export {
  describeFleetAdvisorSchemaObjectSummaryResponseSchema,
  type DescribeFleetAdvisorSchemaObjectSummaryResponse,
} from "./models/describe-fleet-advisor-schema-object-summary-response.js";
export {
  describeFleetAdvisorSchemasRequestSchema,
  type DescribeFleetAdvisorSchemasRequest,
} from "./models/describe-fleet-advisor-schemas-request.js";
export {
  describeFleetAdvisorSchemasResponseSchema,
  type DescribeFleetAdvisorSchemasResponse,
} from "./models/describe-fleet-advisor-schemas-response.js";
export {
  describeInstanceProfilesMessageSchema,
  type DescribeInstanceProfilesMessage,
} from "./models/describe-instance-profiles-message.js";
export {
  describeInstanceProfilesResponseSchema,
  type DescribeInstanceProfilesResponse,
} from "./models/describe-instance-profiles-response.js";
export {
  describeMetadataModelAssessmentsMessageSchema,
  type DescribeMetadataModelAssessmentsMessage,
} from "./models/describe-metadata-model-assessments-message.js";
export {
  describeMetadataModelAssessmentsResponseSchema,
  type DescribeMetadataModelAssessmentsResponse,
} from "./models/describe-metadata-model-assessments-response.js";
export {
  describeMetadataModelChildrenMessageSchema,
  type DescribeMetadataModelChildrenMessage,
} from "./models/describe-metadata-model-children-message.js";
export {
  describeMetadataModelChildrenResponseSchema,
  type DescribeMetadataModelChildrenResponse,
} from "./models/describe-metadata-model-children-response.js";
export {
  describeMetadataModelConversionsMessageSchema,
  type DescribeMetadataModelConversionsMessage,
} from "./models/describe-metadata-model-conversions-message.js";
export {
  describeMetadataModelConversionsResponseSchema,
  type DescribeMetadataModelConversionsResponse,
} from "./models/describe-metadata-model-conversions-response.js";
export {
  describeMetadataModelCreationsMessageSchema,
  type DescribeMetadataModelCreationsMessage,
} from "./models/describe-metadata-model-creations-message.js";
export {
  describeMetadataModelCreationsResponseSchema,
  type DescribeMetadataModelCreationsResponse,
} from "./models/describe-metadata-model-creations-response.js";
export {
  describeMetadataModelExportsAsScriptMessageSchema,
  type DescribeMetadataModelExportsAsScriptMessage,
} from "./models/describe-metadata-model-exports-as-script-message.js";
export {
  describeMetadataModelExportsAsScriptResponseSchema,
  type DescribeMetadataModelExportsAsScriptResponse,
} from "./models/describe-metadata-model-exports-as-script-response.js";
export {
  describeMetadataModelExportsToTargetMessageSchema,
  type DescribeMetadataModelExportsToTargetMessage,
} from "./models/describe-metadata-model-exports-to-target-message.js";
export {
  describeMetadataModelExportsToTargetResponseSchema,
  type DescribeMetadataModelExportsToTargetResponse,
} from "./models/describe-metadata-model-exports-to-target-response.js";
export {
  describeMetadataModelImportsMessageSchema,
  type DescribeMetadataModelImportsMessage,
} from "./models/describe-metadata-model-imports-message.js";
export {
  describeMetadataModelImportsResponseSchema,
  type DescribeMetadataModelImportsResponse,
} from "./models/describe-metadata-model-imports-response.js";
export {
  describeMetadataModelMessageSchema,
  type DescribeMetadataModelMessage,
} from "./models/describe-metadata-model-message.js";
export {
  describeMetadataModelResponseSchema,
  type DescribeMetadataModelResponse,
} from "./models/describe-metadata-model-response.js";
export {
  describeMigrationProjectsMessageSchema,
  type DescribeMigrationProjectsMessage,
} from "./models/describe-migration-projects-message.js";
export {
  describeMigrationProjectsResponseSchema,
  type DescribeMigrationProjectsResponse,
} from "./models/describe-migration-projects-response.js";
export {
  describeOrderableReplicationInstancesMessageSchema,
  type DescribeOrderableReplicationInstancesMessage,
} from "./models/describe-orderable-replication-instances-message.js";
export {
  describeOrderableReplicationInstancesResponseSchema,
  type DescribeOrderableReplicationInstancesResponse,
} from "./models/describe-orderable-replication-instances-response.js";
export {
  describePendingMaintenanceActionsMessageSchema,
  type DescribePendingMaintenanceActionsMessage,
} from "./models/describe-pending-maintenance-actions-message.js";
export {
  describePendingMaintenanceActionsResponseSchema,
  type DescribePendingMaintenanceActionsResponse,
} from "./models/describe-pending-maintenance-actions-response.js";
export {
  describeRecommendationLimitationsRequestSchema,
  type DescribeRecommendationLimitationsRequest,
} from "./models/describe-recommendation-limitations-request.js";
export {
  describeRecommendationLimitationsResponseSchema,
  type DescribeRecommendationLimitationsResponse,
} from "./models/describe-recommendation-limitations-response.js";
export {
  describeRecommendationsRequestSchema,
  type DescribeRecommendationsRequest,
} from "./models/describe-recommendations-request.js";
export {
  describeRecommendationsResponseSchema,
  type DescribeRecommendationsResponse,
} from "./models/describe-recommendations-response.js";
export {
  describeRefreshSchemasStatusMessageSchema,
  type DescribeRefreshSchemasStatusMessage,
} from "./models/describe-refresh-schemas-status-message.js";
export {
  describeRefreshSchemasStatusResponseSchema,
  type DescribeRefreshSchemasStatusResponse,
} from "./models/describe-refresh-schemas-status-response.js";
export {
  describeReplicationConfigsMessageSchema,
  type DescribeReplicationConfigsMessage,
} from "./models/describe-replication-configs-message.js";
export {
  describeReplicationConfigsResponseSchema,
  type DescribeReplicationConfigsResponse,
} from "./models/describe-replication-configs-response.js";
export {
  describeReplicationInstanceTaskLogsMessageSchema,
  type DescribeReplicationInstanceTaskLogsMessage,
} from "./models/describe-replication-instance-task-logs-message.js";
export {
  describeReplicationInstanceTaskLogsResponseSchema,
  type DescribeReplicationInstanceTaskLogsResponse,
} from "./models/describe-replication-instance-task-logs-response.js";
export {
  describeReplicationInstancesMessageSchema,
  type DescribeReplicationInstancesMessage,
} from "./models/describe-replication-instances-message.js";
export {
  describeReplicationInstancesResponseSchema,
  type DescribeReplicationInstancesResponse,
} from "./models/describe-replication-instances-response.js";
export {
  describeReplicationSubnetGroupsMessageSchema,
  type DescribeReplicationSubnetGroupsMessage,
} from "./models/describe-replication-subnet-groups-message.js";
export {
  describeReplicationSubnetGroupsResponseSchema,
  type DescribeReplicationSubnetGroupsResponse,
} from "./models/describe-replication-subnet-groups-response.js";
export {
  describeReplicationTableStatisticsMessageSchema,
  type DescribeReplicationTableStatisticsMessage,
} from "./models/describe-replication-table-statistics-message.js";
export {
  describeReplicationTableStatisticsResponseSchema,
  type DescribeReplicationTableStatisticsResponse,
} from "./models/describe-replication-table-statistics-response.js";
export {
  describeReplicationTaskAssessmentResultsMessageSchema,
  type DescribeReplicationTaskAssessmentResultsMessage,
} from "./models/describe-replication-task-assessment-results-message.js";
export {
  describeReplicationTaskAssessmentResultsResponseSchema,
  type DescribeReplicationTaskAssessmentResultsResponse,
} from "./models/describe-replication-task-assessment-results-response.js";
export {
  describeReplicationTaskAssessmentRunsMessageSchema,
  type DescribeReplicationTaskAssessmentRunsMessage,
} from "./models/describe-replication-task-assessment-runs-message.js";
export {
  describeReplicationTaskAssessmentRunsResponseSchema,
  type DescribeReplicationTaskAssessmentRunsResponse,
} from "./models/describe-replication-task-assessment-runs-response.js";
export {
  describeReplicationTaskIndividualAssessmentsMessageSchema,
  type DescribeReplicationTaskIndividualAssessmentsMessage,
} from "./models/describe-replication-task-individual-assessments-message.js";
export {
  describeReplicationTaskIndividualAssessmentsResponseSchema,
  type DescribeReplicationTaskIndividualAssessmentsResponse,
} from "./models/describe-replication-task-individual-assessments-response.js";
export {
  describeReplicationTasksMessageSchema,
  type DescribeReplicationTasksMessage,
} from "./models/describe-replication-tasks-message.js";
export {
  describeReplicationTasksResponseSchema,
  type DescribeReplicationTasksResponse,
} from "./models/describe-replication-tasks-response.js";
export {
  describeReplicationsMessageSchema,
  type DescribeReplicationsMessage,
} from "./models/describe-replications-message.js";
export {
  describeReplicationsResponseSchema,
  type DescribeReplicationsResponse,
} from "./models/describe-replications-response.js";
export {
  describeSchemasMessageSchema,
  type DescribeSchemasMessage,
} from "./models/describe-schemas-message.js";
export {
  describeSchemasResponseSchema,
  type DescribeSchemasResponse,
} from "./models/describe-schemas-response.js";
export {
  describeTableStatisticsMessageSchema,
  type DescribeTableStatisticsMessage,
} from "./models/describe-table-statistics-message.js";
export {
  describeTableStatisticsResponseSchema,
  type DescribeTableStatisticsResponse,
} from "./models/describe-table-statistics-response.js";
export { dmsTransferSettingsSchema, type DmsTransferSettings } from "./models/dms-transfer-settings.js";
export {
  docDbDataProviderSettingsSchema,
  type DocDbDataProviderSettings,
} from "./models/doc-db-data-provider-settings.js";
export { docDbSettingsSchema, type DocDbSettings } from "./models/doc-db-settings.js";
export { dynamoDbSettingsSchema, type DynamoDbSettings } from "./models/dynamo-db-settings.js";
export { elasticsearchSettingsSchema, type ElasticsearchSettings } from "./models/elasticsearch-settings.js";
export { EncodingType, encodingTypeSchema } from "./models/encoding-type.js";
export { EncryptionMode, encryptionModeSchema } from "./models/encryption-mode.js";
export {
  EncryptionModeRedshiftSettings,
  encryptionModeRedshiftSettingsSchema,
} from "./models/encryption-mode-redshift-settings.js";
export { endpointSchema, type Endpoint } from "./models/endpoint.js";
export { endpointSettingSchema, type EndpointSetting } from "./models/endpoint-setting.js";
export { EndpointType, endpointTypeSchema } from "./models/endpoint-type.js";
export { engineVersionSchema, type EngineVersion } from "./models/engine-version.js";
export { errorDetailsSchema, type ErrorDetails } from "./models/error-details.js";
export { eventSchema, type Event } from "./models/event.js";
export { eventCategoryGroupSchema, type EventCategoryGroup } from "./models/event-category-group.js";
export { eventSubscriptionSchema, type EventSubscription } from "./models/event-subscription.js";
export {
  exportMetadataModelAssessmentMessageSchema,
  type ExportMetadataModelAssessmentMessage,
} from "./models/export-metadata-model-assessment-message.js";
export {
  exportMetadataModelAssessmentResponseSchema,
  type ExportMetadataModelAssessmentResponse,
} from "./models/export-metadata-model-assessment-response.js";
export {
  exportMetadataModelAssessmentResultEntrySchema,
  type ExportMetadataModelAssessmentResultEntry,
} from "./models/export-metadata-model-assessment-result-entry.js";
export { exportSqlDetailsSchema, type ExportSqlDetails } from "./models/export-sql-details.js";
export { failedDependencyFaultSchema, type FailedDependencyFault } from "./models/failed-dependency-fault.js";
export {
  failedDependencyFaultErrorSchema,
  type FailedDependencyFaultError,
} from "./models/failed-dependency-fault-error.js";
export { filterSchema, type Filter } from "./models/filter.js";
export {
  fleetAdvisorLsaAnalysisResponseSchema,
  type FleetAdvisorLsaAnalysisResponse,
} from "./models/fleet-advisor-lsa-analysis-response.js";
export {
  fleetAdvisorSchemaObjectResponseSchema,
  type FleetAdvisorSchemaObjectResponse,
} from "./models/fleet-advisor-schema-object-response.js";
export { gcpMySqlSettingsSchema, type GcpMySqlSettings } from "./models/gcp-my-sql-settings.js";
export {
  getTargetSelectionRulesMessageSchema,
  type GetTargetSelectionRulesMessage,
} from "./models/get-target-selection-rules-message.js";
export {
  getTargetSelectionRulesResponseSchema,
  type GetTargetSelectionRulesResponse,
} from "./models/get-target-selection-rules-response.js";
export { ibmDb2SettingsSchema, type IbmDb2Settings } from "./models/ibm-db2-settings.js";
export {
  ibmDb2LuwDataProviderSettingsSchema,
  type IbmDb2LuwDataProviderSettings,
} from "./models/ibm-db2-luw-data-provider-settings.js";
export {
  ibmDb2ZOsDataProviderSettingsSchema,
  type IbmDb2ZOsDataProviderSettings,
} from "./models/ibm-db2-zos-data-provider-settings.js";
export {
  importCertificateMessageSchema,
  type ImportCertificateMessage,
} from "./models/import-certificate-message.js";
export {
  importCertificateResponseSchema,
  type ImportCertificateResponse,
} from "./models/import-certificate-response.js";
export { instanceProfileSchema, type InstanceProfile } from "./models/instance-profile.js";
export {
  invalidCertificateFaultSchema,
  type InvalidCertificateFault,
} from "./models/invalid-certificate-fault.js";
export {
  invalidCertificateFaultErrorSchema,
  type InvalidCertificateFaultError,
} from "./models/invalid-certificate-fault-error.js";
export {
  invalidResourceStateFaultSchema,
  type InvalidResourceStateFault,
} from "./models/invalid-resource-state-fault.js";
export {
  invalidResourceStateFaultErrorSchema,
  type InvalidResourceStateFaultError,
} from "./models/invalid-resource-state-fault-error.js";
export { inventoryDataSchema, type InventoryData } from "./models/inventory-data.js";
export { kmsAccessDeniedFaultSchema, type KmsAccessDeniedFault } from "./models/kms-access-denied-fault.js";
export {
  kmsAccessDeniedFaultErrorSchema,
  type KmsAccessDeniedFaultError,
} from "./models/kms-access-denied-fault-error.js";
export { kafkaSettingsSchema, type KafkaSettings } from "./models/kafka-settings.js";
export {
  kerberosAuthenticationSettingsSchema,
  type KerberosAuthenticationSettings,
} from "./models/kerberos-authentication-settings.js";
export { kinesisSettingsSchema, type KinesisSettings } from "./models/kinesis-settings.js";
export { lakehouseSettingsSchema, type LakehouseSettings } from "./models/lakehouse-settings.js";
export { limitationSchema, type Limitation } from "./models/limitation.js";
export {
  listTagsForResourceMessageSchema,
  type ListTagsForResourceMessage,
} from "./models/list-tags-for-resource-message.js";
export {
  listTagsForResourceResponseSchema,
  type ListTagsForResourceResponse,
} from "./models/list-tags-for-resource-response.js";
export { MapLongVarcharAs, mapLongVarcharAsSchema } from "./models/map-long-varchar-as.js";
export {
  mariaDbDataProviderSettingsSchema,
  type MariaDbDataProviderSettings,
} from "./models/maria-db-data-provider-settings.js";
export { MessageFormat, messageFormatSchema } from "./models/message-format.js";
export {
  metadataModelPropertiesSchema,
  type MetadataModelProperties,
} from "./models/metadata-model-properties.js";
export {
  metadataModelReferenceSchema,
  type MetadataModelReference,
} from "./models/metadata-model-reference.js";
export {
  microsoftSqlServerSettingsSchema,
  type MicrosoftSqlServerSettings,
} from "./models/microsoft-sql-server-settings.js";
export {
  microsoftSqlServerDataProviderSettingsSchema,
  type MicrosoftSqlServerDataProviderSettings,
} from "./models/microsoft-sql-server-data-provider-settings.js";
export { migrationProjectSchema, type MigrationProject } from "./models/migration-project.js";
export { MigrationType, migrationTypeSchema } from "./models/migration-type.js";
export {
  MigrationTypeDescribeApplicableIndividualAssessmentsMessage,
  migrationTypeDescribeApplicableIndividualAssessmentsMessageSchema,
} from "./models/migration-type-describe-applicable-individual-assessments-message.js";
export {
  MigrationTypeReplicationTask,
  migrationTypeReplicationTaskSchema,
} from "./models/migration-type-replication-task.js";
export {
  modifyConversionConfigurationMessageSchema,
  type ModifyConversionConfigurationMessage,
} from "./models/modify-conversion-configuration-message.js";
export {
  modifyConversionConfigurationResponseSchema,
  type ModifyConversionConfigurationResponse,
} from "./models/modify-conversion-configuration-response.js";
export {
  modifyDataMigrationMessageSchema,
  type ModifyDataMigrationMessage,
} from "./models/modify-data-migration-message.js";
export {
  modifyDataMigrationResponseSchema,
  type ModifyDataMigrationResponse,
} from "./models/modify-data-migration-response.js";
export {
  modifyDataProviderMessageSchema,
  type ModifyDataProviderMessage,
} from "./models/modify-data-provider-message.js";
export {
  modifyDataProviderResponseSchema,
  type ModifyDataProviderResponse,
} from "./models/modify-data-provider-response.js";
export { modifyEndpointMessageSchema, type ModifyEndpointMessage } from "./models/modify-endpoint-message.js";
export {
  modifyEndpointResponseSchema,
  type ModifyEndpointResponse,
} from "./models/modify-endpoint-response.js";
export {
  modifyEventSubscriptionMessageSchema,
  type ModifyEventSubscriptionMessage,
} from "./models/modify-event-subscription-message.js";
export {
  modifyEventSubscriptionResponseSchema,
  type ModifyEventSubscriptionResponse,
} from "./models/modify-event-subscription-response.js";
export {
  modifyInstanceProfileMessageSchema,
  type ModifyInstanceProfileMessage,
} from "./models/modify-instance-profile-message.js";
export {
  modifyInstanceProfileResponseSchema,
  type ModifyInstanceProfileResponse,
} from "./models/modify-instance-profile-response.js";
export {
  modifyMigrationProjectMessageSchema,
  type ModifyMigrationProjectMessage,
} from "./models/modify-migration-project-message.js";
export {
  modifyMigrationProjectResponseSchema,
  type ModifyMigrationProjectResponse,
} from "./models/modify-migration-project-response.js";
export {
  modifyReplicationConfigMessageSchema,
  type ModifyReplicationConfigMessage,
} from "./models/modify-replication-config-message.js";
export {
  modifyReplicationConfigResponseSchema,
  type ModifyReplicationConfigResponse,
} from "./models/modify-replication-config-response.js";
export {
  modifyReplicationInstanceMessageSchema,
  type ModifyReplicationInstanceMessage,
} from "./models/modify-replication-instance-message.js";
export {
  modifyReplicationInstanceResponseSchema,
  type ModifyReplicationInstanceResponse,
} from "./models/modify-replication-instance-response.js";
export {
  modifyReplicationSubnetGroupMessageSchema,
  type ModifyReplicationSubnetGroupMessage,
} from "./models/modify-replication-subnet-group-message.js";
export {
  modifyReplicationSubnetGroupResponseSchema,
  type ModifyReplicationSubnetGroupResponse,
} from "./models/modify-replication-subnet-group-response.js";
export {
  modifyReplicationTaskMessageSchema,
  type ModifyReplicationTaskMessage,
} from "./models/modify-replication-task-message.js";
export {
  modifyReplicationTaskResponseSchema,
  type ModifyReplicationTaskResponse,
} from "./models/modify-replication-task-response.js";
export {
  mongoDbDataProviderSettingsSchema,
  type MongoDbDataProviderSettings,
} from "./models/mongo-db-data-provider-settings.js";
export { mongoDbSettingsSchema, type MongoDbSettings } from "./models/mongo-db-settings.js";
export {
  moveReplicationTaskMessageSchema,
  type MoveReplicationTaskMessage,
} from "./models/move-replication-task-message.js";
export {
  moveReplicationTaskResponseSchema,
  type MoveReplicationTaskResponse,
} from "./models/move-replication-task-response.js";
export { mySqlSettingsSchema, type MySqlSettings } from "./models/my-sql-settings.js";
export {
  mySqlDataProviderSettingsSchema,
  type MySqlDataProviderSettings,
} from "./models/my-sql-data-provider-settings.js";
export { neptuneSettingsSchema, type NeptuneSettings } from "./models/neptune-settings.js";
export { NestingLevel, nestingLevelSchema } from "./models/nesting-level.js";
export {
  oracleDataProviderSettingsSchema,
  type OracleDataProviderSettings,
} from "./models/oracle-data-provider-settings.js";
export { oracleSettingsSchema, type OracleSettings } from "./models/oracle-settings.js";
export {
  orderableReplicationInstanceSchema,
  type OrderableReplicationInstance,
} from "./models/orderable-replication-instance.js";
export { Origin, originSchema } from "./models/origin.js";
export {
  OriginStartMetadataModelExportAsScriptMessage,
  originStartMetadataModelExportAsScriptMessageSchema,
} from "./models/origin-start-metadata-model-export-as-script-message.js";
export {
  OriginStartMetadataModelImportMessage,
  originStartMetadataModelImportMessageSchema,
} from "./models/origin-start-metadata-model-import-message.js";
export { ParquetVersion, parquetVersionSchema } from "./models/parquet-version.js";
export {
  pendingMaintenanceActionSchema,
  type PendingMaintenanceAction,
} from "./models/pending-maintenance-action.js";
export { PluginName, pluginNameSchema } from "./models/plugin-name.js";
export { postgreSqlSettingsSchema, type PostgreSqlSettings } from "./models/postgre-sql-settings.js";
export {
  postgreSqlDataProviderSettingsSchema,
  type PostgreSqlDataProviderSettings,
} from "./models/postgre-sql-data-provider-settings.js";
export {
  premigrationAssessmentStatusSchema,
  type PremigrationAssessmentStatus,
} from "./models/premigration-assessment-status.js";
export { processedObjectSchema, type ProcessedObject } from "./models/processed-object.js";
export { progressSchema, type Progress } from "./models/progress.js";
export { provisionDataSchema, type ProvisionData } from "./models/provision-data.js";
export { rdsConfigurationSchema, type RdsConfiguration } from "./models/rds-configuration.js";
export { rdsRecommendationSchema, type RdsRecommendation } from "./models/rds-recommendation.js";
export { rdsRequirementsSchema, type RdsRequirements } from "./models/rds-requirements.js";
export {
  rebootReplicationInstanceMessageSchema,
  type RebootReplicationInstanceMessage,
} from "./models/reboot-replication-instance-message.js";
export {
  rebootReplicationInstanceResponseSchema,
  type RebootReplicationInstanceResponse,
} from "./models/reboot-replication-instance-response.js";
export { recommendationSchema, type Recommendation } from "./models/recommendation.js";
export { recommendationDataSchema, type RecommendationData } from "./models/recommendation-data.js";
export {
  recommendationSettingsSchema,
  type RecommendationSettings,
} from "./models/recommendation-settings.js";
export { redisSettingsSchema, type RedisSettings } from "./models/redis-settings.js";
export {
  redshiftDataProviderSettingsSchema,
  type RedshiftDataProviderSettings,
} from "./models/redshift-data-provider-settings.js";
export { redshiftSettingsSchema, type RedshiftSettings } from "./models/redshift-settings.js";
export { refreshSchemasMessageSchema, type RefreshSchemasMessage } from "./models/refresh-schemas-message.js";
export {
  refreshSchemasResponseSchema,
  type RefreshSchemasResponse,
} from "./models/refresh-schemas-response.js";
export { refreshSchemasStatusSchema, type RefreshSchemasStatus } from "./models/refresh-schemas-status.js";
export { ReleaseStatus, releaseStatusSchema } from "./models/release-status.js";
export {
  ReleaseStatusAwsDatabaseMigrationServiceOperationsApi,
  releaseStatusAwsDatabaseMigrationServiceOperationsApiSchema,
} from "./models/release-status-aws-database-migration-service-operations-api.js";
export { ReloadOption, reloadOptionSchema } from "./models/reload-option.js";
export {
  ReloadOptionAwsDatabaseMigrationServiceOperationsApi,
  reloadOptionAwsDatabaseMigrationServiceOperationsApiSchema,
} from "./models/reload-option-aws-database-migration-service-operations-api.js";
export {
  ReloadOptionReloadTablesMessage,
  reloadOptionReloadTablesMessageSchema,
} from "./models/reload-option-reload-tables-message.js";
export {
  reloadReplicationTablesMessageSchema,
  type ReloadReplicationTablesMessage,
} from "./models/reload-replication-tables-message.js";
export {
  reloadReplicationTablesResponseSchema,
  type ReloadReplicationTablesResponse,
} from "./models/reload-replication-tables-response.js";
export { reloadTablesMessageSchema, type ReloadTablesMessage } from "./models/reload-tables-message.js";
export {
  reloadTablesMessageAwsDatabaseMigrationServiceOperationsApiSchema,
  type ReloadTablesMessageAwsDatabaseMigrationServiceOperationsApi,
} from "./models/reload-tables-message-aws-database-migration-service-operations-api.js";
export { reloadTablesResponseSchema, type ReloadTablesResponse } from "./models/reload-tables-response.js";
export {
  removeTagsFromResourceMessageSchema,
  type RemoveTagsFromResourceMessage,
} from "./models/remove-tags-from-resource-message.js";
export { replicationSchema, type Replication } from "./models/replication.js";
export { replicationConfigSchema, type ReplicationConfig } from "./models/replication-config.js";
export { replicationInstanceSchema, type ReplicationInstance } from "./models/replication-instance.js";
export {
  replicationInstanceTaskLogSchema,
  type ReplicationInstanceTaskLog,
} from "./models/replication-instance-task-log.js";
export {
  replicationPendingModifiedValuesSchema,
  type ReplicationPendingModifiedValues,
} from "./models/replication-pending-modified-values.js";
export { replicationStatsSchema, type ReplicationStats } from "./models/replication-stats.js";
export {
  replicationSubnetGroupSchema,
  type ReplicationSubnetGroup,
} from "./models/replication-subnet-group.js";
export { replicationTaskSchema, type ReplicationTask } from "./models/replication-task.js";
export {
  replicationTaskAssessmentResultSchema,
  type ReplicationTaskAssessmentResult,
} from "./models/replication-task-assessment-result.js";
export {
  replicationTaskAssessmentRunSchema,
  type ReplicationTaskAssessmentRun,
} from "./models/replication-task-assessment-run.js";
export {
  replicationTaskAssessmentRunProgressSchema,
  type ReplicationTaskAssessmentRunProgress,
} from "./models/replication-task-assessment-run-progress.js";
export {
  replicationTaskAssessmentRunResultStatisticSchema,
  type ReplicationTaskAssessmentRunResultStatistic,
} from "./models/replication-task-assessment-run-result-statistic.js";
export {
  replicationTaskIndividualAssessmentSchema,
  type ReplicationTaskIndividualAssessment,
} from "./models/replication-task-individual-assessment.js";
export { replicationTaskStatsSchema, type ReplicationTaskStats } from "./models/replication-task-stats.js";
export { ReplicationType, replicationTypeSchema } from "./models/replication-type.js";
export {
  ReplicationTypeAwsDatabaseMigrationServiceReplicationConfigApi,
  replicationTypeAwsDatabaseMigrationServiceReplicationConfigApiSchema,
} from "./models/replication-type-aws-database-migration-service-replication-config-api.js";
export {
  ReplicationTypeModifyReplicationConfigMessage,
  replicationTypeModifyReplicationConfigMessageSchema,
} from "./models/replication-type-modify-replication-config-message.js";
export {
  ReplicationTypeReplicationConfig,
  replicationTypeReplicationConfigSchema,
} from "./models/replication-type-replication-config.js";
export {
  resourceNotFoundFaultSchema,
  type ResourceNotFoundFault,
} from "./models/resource-not-found-fault.js";
export {
  resourceNotFoundFaultErrorSchema,
  type ResourceNotFoundFaultError,
} from "./models/resource-not-found-fault-error.js";
export {
  resourcePendingMaintenanceActionsSchema,
  type ResourcePendingMaintenanceActions,
} from "./models/resource-pending-maintenance-actions.js";
export {
  runFleetAdvisorLsaAnalysisResponseSchema,
  type RunFleetAdvisorLsaAnalysisResponse,
} from "./models/run-fleet-advisor-lsa-analysis-response.js";
export { s3SettingsSchema, type S3Settings } from "./models/s3-settings.js";
export {
  scApplicationAttributesSchema,
  type ScApplicationAttributes,
} from "./models/sc-application-attributes.js";
export { SafeguardPolicy, safeguardPolicySchema } from "./models/safeguard-policy.js";
export { SaslMechanism, saslMechanismSchema } from "./models/sasl-mechanism.js";
export {
  schemaConversionRequestSchema,
  type SchemaConversionRequest,
} from "./models/schema-conversion-request.js";
export { schemaResponseSchema, type SchemaResponse } from "./models/schema-response.js";
export {
  schemaShortInfoResponseSchema,
  type SchemaShortInfoResponse,
} from "./models/schema-short-info-response.js";
export { SecurityProtocol, securityProtocolSchema } from "./models/security-protocol.js";
export {
  serverShortInfoResponseSchema,
  type ServerShortInfoResponse,
} from "./models/server-short-info-response.js";
export { sourceDataSettingSchema, type SourceDataSetting } from "./models/source-data-setting.js";
export { SourceType, sourceTypeSchema } from "./models/source-type.js";
export { SourceTypeEvent, sourceTypeEventSchema } from "./models/source-type-event.js";
export {
  SslEndpointIdentificationAlgorithm,
  sslEndpointIdentificationAlgorithmSchema,
} from "./models/ssl-endpoint-identification-algorithm.js";
export { SslMode, sslModeSchema } from "./models/ssl-mode.js";
export {
  SslModeAwsDatabaseMigrationServiceDataProviderApi,
  sslModeAwsDatabaseMigrationServiceDataProviderApiSchema,
} from "./models/ssl-mode-aws-database-migration-service-data-provider-api.js";
export {
  SslModeDocDbDataProviderSettings,
  sslModeDocDbDataProviderSettingsSchema,
} from "./models/ssl-mode-doc-db-data-provider-settings.js";
export {
  SslModeIbmDb2LuwDataProviderSettings,
  sslModeIbmDb2LuwDataProviderSettingsSchema,
} from "./models/ssl-mode-ibm-db2-luw-data-provider-settings.js";
export {
  SslModeIbmDb2ZOsDataProviderSettings,
  sslModeIbmDb2ZOsDataProviderSettingsSchema,
} from "./models/ssl-mode-ibm-db2-zos-data-provider-settings.js";
export {
  SslModeMariaDbDataProviderSettings,
  sslModeMariaDbDataProviderSettingsSchema,
} from "./models/ssl-mode-maria-db-data-provider-settings.js";
export {
  SslModeMicrosoftSqlServerDataProviderSettings,
  sslModeMicrosoftSqlServerDataProviderSettingsSchema,
} from "./models/ssl-mode-microsoft-sql-server-data-provider-settings.js";
export {
  SslModeMongoDbDataProviderSettings,
  sslModeMongoDbDataProviderSettingsSchema,
} from "./models/ssl-mode-mongo-db-data-provider-settings.js";
export {
  SslModeMySqlDataProviderSettings,
  sslModeMySqlDataProviderSettingsSchema,
} from "./models/ssl-mode-my-sql-data-provider-settings.js";
export {
  SslModeOracleDataProviderSettings,
  sslModeOracleDataProviderSettingsSchema,
} from "./models/ssl-mode-oracle-data-provider-settings.js";
export {
  SslModeSybaseAseDataProviderSettings,
  sslModeSybaseAseDataProviderSettingsSchema,
} from "./models/ssl-mode-sybase-ase-data-provider-settings.js";
export { SslModeVariantJbqikv, sslModeVariantJbqikvSchema } from "./models/ssl-mode-variant-jbqikv.js";
export { SslSecurityProtocol, sslSecurityProtocolSchema } from "./models/ssl-security-protocol.js";
export {
  startDataMigrationMessageSchema,
  type StartDataMigrationMessage,
} from "./models/start-data-migration-message.js";
export {
  startDataMigrationResponseSchema,
  type StartDataMigrationResponse,
} from "./models/start-data-migration-response.js";
export {
  startExtensionPackAssociationMessageSchema,
  type StartExtensionPackAssociationMessage,
} from "./models/start-extension-pack-association-message.js";
export {
  startExtensionPackAssociationResponseSchema,
  type StartExtensionPackAssociationResponse,
} from "./models/start-extension-pack-association-response.js";
export {
  startMetadataModelAssessmentMessageSchema,
  type StartMetadataModelAssessmentMessage,
} from "./models/start-metadata-model-assessment-message.js";
export {
  startMetadataModelAssessmentResponseSchema,
  type StartMetadataModelAssessmentResponse,
} from "./models/start-metadata-model-assessment-response.js";
export {
  startMetadataModelConversionMessageSchema,
  type StartMetadataModelConversionMessage,
} from "./models/start-metadata-model-conversion-message.js";
export {
  startMetadataModelConversionResponseSchema,
  type StartMetadataModelConversionResponse,
} from "./models/start-metadata-model-conversion-response.js";
export {
  startMetadataModelCreationMessageSchema,
  type StartMetadataModelCreationMessage,
} from "./models/start-metadata-model-creation-message.js";
export {
  startMetadataModelCreationResponseSchema,
  type StartMetadataModelCreationResponse,
} from "./models/start-metadata-model-creation-response.js";
export {
  startMetadataModelExportAsScriptMessageSchema,
  type StartMetadataModelExportAsScriptMessage,
} from "./models/start-metadata-model-export-as-script-message.js";
export {
  startMetadataModelExportAsScriptResponseSchema,
  type StartMetadataModelExportAsScriptResponse,
} from "./models/start-metadata-model-export-as-script-response.js";
export {
  startMetadataModelExportToTargetMessageSchema,
  type StartMetadataModelExportToTargetMessage,
} from "./models/start-metadata-model-export-to-target-message.js";
export {
  startMetadataModelExportToTargetResponseSchema,
  type StartMetadataModelExportToTargetResponse,
} from "./models/start-metadata-model-export-to-target-response.js";
export {
  startMetadataModelImportMessageSchema,
  type StartMetadataModelImportMessage,
} from "./models/start-metadata-model-import-message.js";
export {
  startMetadataModelImportResponseSchema,
  type StartMetadataModelImportResponse,
} from "./models/start-metadata-model-import-response.js";
export {
  startRecommendationsRequestSchema,
  type StartRecommendationsRequest,
} from "./models/start-recommendations-request.js";
export {
  startRecommendationsRequestEntrySchema,
  type StartRecommendationsRequestEntry,
} from "./models/start-recommendations-request-entry.js";
export {
  startReplicationMessageSchema,
  type StartReplicationMessage,
} from "./models/start-replication-message.js";
export {
  startReplicationResponseSchema,
  type StartReplicationResponse,
} from "./models/start-replication-response.js";
export {
  startReplicationTaskAssessmentMessageSchema,
  type StartReplicationTaskAssessmentMessage,
} from "./models/start-replication-task-assessment-message.js";
export {
  startReplicationTaskAssessmentResponseSchema,
  type StartReplicationTaskAssessmentResponse,
} from "./models/start-replication-task-assessment-response.js";
export {
  startReplicationTaskAssessmentRunMessageSchema,
  type StartReplicationTaskAssessmentRunMessage,
} from "./models/start-replication-task-assessment-run-message.js";
export {
  startReplicationTaskAssessmentRunResponseSchema,
  type StartReplicationTaskAssessmentRunResponse,
} from "./models/start-replication-task-assessment-run-response.js";
export {
  startReplicationTaskMessageSchema,
  type StartReplicationTaskMessage,
} from "./models/start-replication-task-message.js";
export {
  startReplicationTaskResponseSchema,
  type StartReplicationTaskResponse,
} from "./models/start-replication-task-response.js";
export {
  StartReplicationTaskType,
  startReplicationTaskTypeSchema,
} from "./models/start-replication-task-type.js";
export { StartType, startTypeSchema } from "./models/start-type.js";
export { statementPropertiesSchema, type StatementProperties } from "./models/statement-properties.js";
export { Status, statusSchema } from "./models/status.js";
export {
  stopDataMigrationMessageSchema,
  type StopDataMigrationMessage,
} from "./models/stop-data-migration-message.js";
export {
  stopDataMigrationResponseSchema,
  type StopDataMigrationResponse,
} from "./models/stop-data-migration-response.js";
export {
  stopReplicationMessageSchema,
  type StopReplicationMessage,
} from "./models/stop-replication-message.js";
export {
  stopReplicationResponseSchema,
  type StopReplicationResponse,
} from "./models/stop-replication-response.js";
export {
  stopReplicationTaskMessageSchema,
  type StopReplicationTaskMessage,
} from "./models/stop-replication-task-message.js";
export {
  stopReplicationTaskResponseSchema,
  type StopReplicationTaskResponse,
} from "./models/stop-replication-task-response.js";
export { subnetSchema, type Subnet } from "./models/subnet.js";
export { supportedEndpointTypeSchema, type SupportedEndpointType } from "./models/supported-endpoint-type.js";
export {
  sybaseAseDataProviderSettingsSchema,
  type SybaseAseDataProviderSettings,
} from "./models/sybase-ase-data-provider-settings.js";
export { sybaseSettingsSchema, type SybaseSettings } from "./models/sybase-settings.js";
export { TablePreparationMode, tablePreparationModeSchema } from "./models/table-preparation-mode.js";
export { tableStatisticsSchema, type TableStatistics } from "./models/table-statistics.js";
export { tableToReloadSchema, type TableToReload } from "./models/table-to-reload.js";
export { tagSchema, type Tag } from "./models/tag.js";
export { targetDataSettingSchema, type TargetDataSetting } from "./models/target-data-setting.js";
export { TargetDbType, targetDbTypeSchema } from "./models/target-db-type.js";
export {
  TargetDbTypeGcpMySqlSettings,
  targetDbTypeGcpMySqlSettingsSchema,
} from "./models/target-db-type-gcp-my-sql-settings.js";
export { testConnectionMessageSchema, type TestConnectionMessage } from "./models/test-connection-message.js";
export {
  testConnectionResponseSchema,
  type TestConnectionResponse,
} from "./models/test-connection-response.js";
export { timestreamSettingsSchema, type TimestreamSettings } from "./models/timestream-settings.js";
export { TlogAccessMode, tlogAccessModeSchema } from "./models/tlog-access-mode.js";
export { Type, typeSchema } from "./models/type.js";
export {
  updateSubscriptionsToEventBridgeMessageSchema,
  type UpdateSubscriptionsToEventBridgeMessage,
} from "./models/update-subscriptions-to-event-bridge-message.js";
export {
  updateSubscriptionsToEventBridgeResponseSchema,
  type UpdateSubscriptionsToEventBridgeResponse,
} from "./models/update-subscriptions-to-event-bridge-response.js";
export { VersionStatus, versionStatusSchema } from "./models/version-status.js";
export {
  vpcSecurityGroupMembershipSchema,
  type VpcSecurityGroupMembership,
} from "./models/vpc-security-group-membership.js";
export { XAmzTarget, xAmzTargetSchema } from "./models/xamz-target.js";
export {
  XAmzTargetAwsDatabaseMigrationServiceDataMigrationApi,
  xAmzTargetAwsDatabaseMigrationServiceDataMigrationApiSchema,
} from "./models/xamz-target-aws-database-migration-service-data-migration-api.js";
export {
  XAmzTargetAwsDatabaseMigrationServiceDataProviderApi,
  xAmzTargetAwsDatabaseMigrationServiceDataProviderApiSchema,
} from "./models/xamz-target-aws-database-migration-service-data-provider-api.js";
export {
  XAmzTargetAwsDatabaseMigrationServiceInstanceProfileApi,
  xAmzTargetAwsDatabaseMigrationServiceInstanceProfileApiSchema,
} from "./models/xamz-target-aws-database-migration-service-instance-profile-api.js";
export {
  XAmzTargetAwsDatabaseMigrationServiceMetadataModelAssessmentApi,
  xAmzTargetAwsDatabaseMigrationServiceMetadataModelAssessmentApiSchema,
} from "./models/xamz-target-aws-database-migration-service-metadata-model-assessment-api.js";
export {
  XAmzTargetAwsDatabaseMigrationServiceMetadataModelConversionApi,
  xAmzTargetAwsDatabaseMigrationServiceMetadataModelConversionApiSchema,
} from "./models/xamz-target-aws-database-migration-service-metadata-model-conversion-api.js";
export {
  XAmzTargetAwsDatabaseMigrationServiceMetadataModelCreationApi,
  xAmzTargetAwsDatabaseMigrationServiceMetadataModelCreationApiSchema,
} from "./models/xamz-target-aws-database-migration-service-metadata-model-creation-api.js";
export {
  XAmzTargetAwsDatabaseMigrationServiceMigrationProjectApi,
  xAmzTargetAwsDatabaseMigrationServiceMigrationProjectApiSchema,
} from "./models/xamz-target-aws-database-migration-service-migration-project-api.js";
export {
  XAmzTargetAwsDatabaseMigrationServiceReplicationApi,
  xAmzTargetAwsDatabaseMigrationServiceReplicationApiSchema,
} from "./models/xamz-target-aws-database-migration-service-replication-api.js";
export {
  XAmzTargetAwsDatabaseMigrationServiceReplicationConfigApi,
  xAmzTargetAwsDatabaseMigrationServiceReplicationConfigApiSchema,
} from "./models/xamz-target-aws-database-migration-service-replication-config-api.js";
export {
  XAmzTargetApplyPendingMaintenanceAction,
  xAmzTargetApplyPendingMaintenanceActionSchema,
} from "./models/xamz-target-apply-pending-maintenance-action.js";
export {
  XAmzTargetBatchStartRecommendations,
  xAmzTargetBatchStartRecommendationsSchema,
} from "./models/xamz-target-batch-start-recommendations.js";
export {
  XAmzTargetCancelReplicationTaskAssessmentRun,
  xAmzTargetCancelReplicationTaskAssessmentRunSchema,
} from "./models/xamz-target-cancel-replication-task-assessment-run.js";
export {
  XAmzTargetCreateEndpoint,
  xAmzTargetCreateEndpointSchema,
} from "./models/xamz-target-create-endpoint.js";
export {
  XAmzTargetCreateEventSubscription,
  xAmzTargetCreateEventSubscriptionSchema,
} from "./models/xamz-target-create-event-subscription.js";
export {
  XAmzTargetCreateFleetAdvisorCollector,
  xAmzTargetCreateFleetAdvisorCollectorSchema,
} from "./models/xamz-target-create-fleet-advisor-collector.js";
export {
  XAmzTargetCreateReplicationInstance,
  xAmzTargetCreateReplicationInstanceSchema,
} from "./models/xamz-target-create-replication-instance.js";
export {
  XAmzTargetCreateReplicationSubnetGroup,
  xAmzTargetCreateReplicationSubnetGroupSchema,
} from "./models/xamz-target-create-replication-subnet-group.js";
export {
  XAmzTargetCreateReplicationTask,
  xAmzTargetCreateReplicationTaskSchema,
} from "./models/xamz-target-create-replication-task.js";
export {
  XAmzTargetDeleteCertificate,
  xAmzTargetDeleteCertificateSchema,
} from "./models/xamz-target-delete-certificate.js";
export {
  XAmzTargetDeleteConnection,
  xAmzTargetDeleteConnectionSchema,
} from "./models/xamz-target-delete-connection.js";
export {
  XAmzTargetDeleteDataMigration,
  xAmzTargetDeleteDataMigrationSchema,
} from "./models/xamz-target-delete-data-migration.js";
export {
  XAmzTargetDeleteDataProvider,
  xAmzTargetDeleteDataProviderSchema,
} from "./models/xamz-target-delete-data-provider.js";
export {
  XAmzTargetDeleteEndpoint,
  xAmzTargetDeleteEndpointSchema,
} from "./models/xamz-target-delete-endpoint.js";
export {
  XAmzTargetDeleteEventSubscription,
  xAmzTargetDeleteEventSubscriptionSchema,
} from "./models/xamz-target-delete-event-subscription.js";
export {
  XAmzTargetDeleteFleetAdvisorCollector,
  xAmzTargetDeleteFleetAdvisorCollectorSchema,
} from "./models/xamz-target-delete-fleet-advisor-collector.js";
export {
  XAmzTargetDeleteFleetAdvisorDatabases,
  xAmzTargetDeleteFleetAdvisorDatabasesSchema,
} from "./models/xamz-target-delete-fleet-advisor-databases.js";
export {
  XAmzTargetDeleteInstanceProfile,
  xAmzTargetDeleteInstanceProfileSchema,
} from "./models/xamz-target-delete-instance-profile.js";
export {
  XAmzTargetDeleteMigrationProject,
  xAmzTargetDeleteMigrationProjectSchema,
} from "./models/xamz-target-delete-migration-project.js";
export {
  XAmzTargetDeleteReplicationConfig,
  xAmzTargetDeleteReplicationConfigSchema,
} from "./models/xamz-target-delete-replication-config.js";
export {
  XAmzTargetDeleteReplicationInstance,
  xAmzTargetDeleteReplicationInstanceSchema,
} from "./models/xamz-target-delete-replication-instance.js";
export {
  XAmzTargetDeleteReplicationSubnetGroup,
  xAmzTargetDeleteReplicationSubnetGroupSchema,
} from "./models/xamz-target-delete-replication-subnet-group.js";
export {
  XAmzTargetDeleteReplicationTask,
  xAmzTargetDeleteReplicationTaskSchema,
} from "./models/xamz-target-delete-replication-task.js";
export {
  XAmzTargetDeleteReplicationTaskAssessmentRun,
  xAmzTargetDeleteReplicationTaskAssessmentRunSchema,
} from "./models/xamz-target-delete-replication-task-assessment-run.js";
export {
  XAmzTargetDescribeAccountAttributes,
  xAmzTargetDescribeAccountAttributesSchema,
} from "./models/xamz-target-describe-account-attributes.js";
export {
  XAmzTargetDescribeApplicableIndividualAssessments,
  xAmzTargetDescribeApplicableIndividualAssessmentsSchema,
} from "./models/xamz-target-describe-applicable-individual-assessments.js";
export {
  XAmzTargetDescribeCertificates,
  xAmzTargetDescribeCertificatesSchema,
} from "./models/xamz-target-describe-certificates.js";
export {
  XAmzTargetDescribeConnections,
  xAmzTargetDescribeConnectionsSchema,
} from "./models/xamz-target-describe-connections.js";
export {
  XAmzTargetDescribeConversionConfiguration,
  xAmzTargetDescribeConversionConfigurationSchema,
} from "./models/xamz-target-describe-conversion-configuration.js";
export {
  XAmzTargetDescribeDataMigrations,
  xAmzTargetDescribeDataMigrationsSchema,
} from "./models/xamz-target-describe-data-migrations.js";
export {
  XAmzTargetDescribeDataProviders,
  xAmzTargetDescribeDataProvidersSchema,
} from "./models/xamz-target-describe-data-providers.js";
export {
  XAmzTargetDescribeEndpointSettings,
  xAmzTargetDescribeEndpointSettingsSchema,
} from "./models/xamz-target-describe-endpoint-settings.js";
export {
  XAmzTargetDescribeEndpointTypes,
  xAmzTargetDescribeEndpointTypesSchema,
} from "./models/xamz-target-describe-endpoint-types.js";
export {
  XAmzTargetDescribeEndpoints,
  xAmzTargetDescribeEndpointsSchema,
} from "./models/xamz-target-describe-endpoints.js";
export {
  XAmzTargetDescribeEngineVersions,
  xAmzTargetDescribeEngineVersionsSchema,
} from "./models/xamz-target-describe-engine-versions.js";
export {
  XAmzTargetDescribeEventCategories,
  xAmzTargetDescribeEventCategoriesSchema,
} from "./models/xamz-target-describe-event-categories.js";
export {
  XAmzTargetDescribeEventSubscriptions,
  xAmzTargetDescribeEventSubscriptionsSchema,
} from "./models/xamz-target-describe-event-subscriptions.js";
export {
  XAmzTargetDescribeEvents,
  xAmzTargetDescribeEventsSchema,
} from "./models/xamz-target-describe-events.js";
export {
  XAmzTargetDescribeExtensionPackAssociations,
  xAmzTargetDescribeExtensionPackAssociationsSchema,
} from "./models/xamz-target-describe-extension-pack-associations.js";
export {
  XAmzTargetDescribeFleetAdvisorCollectors,
  xAmzTargetDescribeFleetAdvisorCollectorsSchema,
} from "./models/xamz-target-describe-fleet-advisor-collectors.js";
export {
  XAmzTargetDescribeFleetAdvisorDatabases,
  xAmzTargetDescribeFleetAdvisorDatabasesSchema,
} from "./models/xamz-target-describe-fleet-advisor-databases.js";
export {
  XAmzTargetDescribeFleetAdvisorLsaAnalysis,
  xAmzTargetDescribeFleetAdvisorLsaAnalysisSchema,
} from "./models/xamz-target-describe-fleet-advisor-lsa-analysis.js";
export {
  XAmzTargetDescribeFleetAdvisorSchemaObjectSummary,
  xAmzTargetDescribeFleetAdvisorSchemaObjectSummarySchema,
} from "./models/xamz-target-describe-fleet-advisor-schema-object-summary.js";
export {
  XAmzTargetDescribeFleetAdvisorSchemas,
  xAmzTargetDescribeFleetAdvisorSchemasSchema,
} from "./models/xamz-target-describe-fleet-advisor-schemas.js";
export {
  XAmzTargetDescribeInstanceProfiles,
  xAmzTargetDescribeInstanceProfilesSchema,
} from "./models/xamz-target-describe-instance-profiles.js";
export {
  XAmzTargetDescribeMetadataModel,
  xAmzTargetDescribeMetadataModelSchema,
} from "./models/xamz-target-describe-metadata-model.js";
export {
  XAmzTargetDescribeMetadataModelChildren,
  xAmzTargetDescribeMetadataModelChildrenSchema,
} from "./models/xamz-target-describe-metadata-model-children.js";
export {
  XAmzTargetDescribeMetadataModelConversions,
  xAmzTargetDescribeMetadataModelConversionsSchema,
} from "./models/xamz-target-describe-metadata-model-conversions.js";
export {
  XAmzTargetDescribeMetadataModelCreations,
  xAmzTargetDescribeMetadataModelCreationsSchema,
} from "./models/xamz-target-describe-metadata-model-creations.js";
export {
  XAmzTargetDescribeMetadataModelExportsAsScript,
  xAmzTargetDescribeMetadataModelExportsAsScriptSchema,
} from "./models/xamz-target-describe-metadata-model-exports-as-script.js";
export {
  XAmzTargetDescribeMetadataModelExportsToTarget,
  xAmzTargetDescribeMetadataModelExportsToTargetSchema,
} from "./models/xamz-target-describe-metadata-model-exports-to-target.js";
export {
  XAmzTargetDescribeMetadataModelImports,
  xAmzTargetDescribeMetadataModelImportsSchema,
} from "./models/xamz-target-describe-metadata-model-imports.js";
export {
  XAmzTargetDescribeMigrationProjects,
  xAmzTargetDescribeMigrationProjectsSchema,
} from "./models/xamz-target-describe-migration-projects.js";
export {
  XAmzTargetDescribeOrderableReplicationInstances,
  xAmzTargetDescribeOrderableReplicationInstancesSchema,
} from "./models/xamz-target-describe-orderable-replication-instances.js";
export {
  XAmzTargetDescribePendingMaintenanceActions,
  xAmzTargetDescribePendingMaintenanceActionsSchema,
} from "./models/xamz-target-describe-pending-maintenance-actions.js";
export {
  XAmzTargetDescribeRecommendationLimitations,
  xAmzTargetDescribeRecommendationLimitationsSchema,
} from "./models/xamz-target-describe-recommendation-limitations.js";
export {
  XAmzTargetDescribeRecommendations,
  xAmzTargetDescribeRecommendationsSchema,
} from "./models/xamz-target-describe-recommendations.js";
export {
  XAmzTargetDescribeRefreshSchemasStatus,
  xAmzTargetDescribeRefreshSchemasStatusSchema,
} from "./models/xamz-target-describe-refresh-schemas-status.js";
export {
  XAmzTargetDescribeReplicationConfigs,
  xAmzTargetDescribeReplicationConfigsSchema,
} from "./models/xamz-target-describe-replication-configs.js";
export {
  XAmzTargetDescribeReplicationInstanceTaskLogs,
  xAmzTargetDescribeReplicationInstanceTaskLogsSchema,
} from "./models/xamz-target-describe-replication-instance-task-logs.js";
export {
  XAmzTargetDescribeReplicationInstances,
  xAmzTargetDescribeReplicationInstancesSchema,
} from "./models/xamz-target-describe-replication-instances.js";
export {
  XAmzTargetDescribeReplicationSubnetGroups,
  xAmzTargetDescribeReplicationSubnetGroupsSchema,
} from "./models/xamz-target-describe-replication-subnet-groups.js";
export {
  XAmzTargetDescribeReplicationTableStatistics,
  xAmzTargetDescribeReplicationTableStatisticsSchema,
} from "./models/xamz-target-describe-replication-table-statistics.js";
export {
  XAmzTargetDescribeReplicationTaskAssessmentResults,
  xAmzTargetDescribeReplicationTaskAssessmentResultsSchema,
} from "./models/xamz-target-describe-replication-task-assessment-results.js";
export {
  XAmzTargetDescribeReplicationTaskAssessmentRuns,
  xAmzTargetDescribeReplicationTaskAssessmentRunsSchema,
} from "./models/xamz-target-describe-replication-task-assessment-runs.js";
export {
  XAmzTargetDescribeReplicationTaskIndividualAssessments,
  xAmzTargetDescribeReplicationTaskIndividualAssessmentsSchema,
} from "./models/xamz-target-describe-replication-task-individual-assessments.js";
export {
  XAmzTargetDescribeReplicationTasks,
  xAmzTargetDescribeReplicationTasksSchema,
} from "./models/xamz-target-describe-replication-tasks.js";
export {
  XAmzTargetDescribeSchemas,
  xAmzTargetDescribeSchemasSchema,
} from "./models/xamz-target-describe-schemas.js";
export {
  XAmzTargetDescribeTableStatistics,
  xAmzTargetDescribeTableStatisticsSchema,
} from "./models/xamz-target-describe-table-statistics.js";
export {
  XAmzTargetExportMetadataModelAssessment,
  xAmzTargetExportMetadataModelAssessmentSchema,
} from "./models/xamz-target-export-metadata-model-assessment.js";
export {
  XAmzTargetGetTargetSelectionRules,
  xAmzTargetGetTargetSelectionRulesSchema,
} from "./models/xamz-target-get-target-selection-rules.js";
export {
  XAmzTargetImportCertificate,
  xAmzTargetImportCertificateSchema,
} from "./models/xamz-target-import-certificate.js";
export {
  XAmzTargetListTagsForResource,
  xAmzTargetListTagsForResourceSchema,
} from "./models/xamz-target-list-tags-for-resource.js";
export {
  XAmzTargetModifyConversionConfiguration,
  xAmzTargetModifyConversionConfigurationSchema,
} from "./models/xamz-target-modify-conversion-configuration.js";
export {
  XAmzTargetModifyDataMigration,
  xAmzTargetModifyDataMigrationSchema,
} from "./models/xamz-target-modify-data-migration.js";
export {
  XAmzTargetModifyDataProvider,
  xAmzTargetModifyDataProviderSchema,
} from "./models/xamz-target-modify-data-provider.js";
export {
  XAmzTargetModifyEndpoint,
  xAmzTargetModifyEndpointSchema,
} from "./models/xamz-target-modify-endpoint.js";
export {
  XAmzTargetModifyEventSubscription,
  xAmzTargetModifyEventSubscriptionSchema,
} from "./models/xamz-target-modify-event-subscription.js";
export {
  XAmzTargetModifyInstanceProfile,
  xAmzTargetModifyInstanceProfileSchema,
} from "./models/xamz-target-modify-instance-profile.js";
export {
  XAmzTargetModifyMigrationProject,
  xAmzTargetModifyMigrationProjectSchema,
} from "./models/xamz-target-modify-migration-project.js";
export {
  XAmzTargetModifyReplicationConfig,
  xAmzTargetModifyReplicationConfigSchema,
} from "./models/xamz-target-modify-replication-config.js";
export {
  XAmzTargetModifyReplicationInstance,
  xAmzTargetModifyReplicationInstanceSchema,
} from "./models/xamz-target-modify-replication-instance.js";
export {
  XAmzTargetModifyReplicationSubnetGroup,
  xAmzTargetModifyReplicationSubnetGroupSchema,
} from "./models/xamz-target-modify-replication-subnet-group.js";
export {
  XAmzTargetModifyReplicationTask,
  xAmzTargetModifyReplicationTaskSchema,
} from "./models/xamz-target-modify-replication-task.js";
export {
  XAmzTargetMoveReplicationTask,
  xAmzTargetMoveReplicationTaskSchema,
} from "./models/xamz-target-move-replication-task.js";
export {
  XAmzTargetRebootReplicationInstance,
  xAmzTargetRebootReplicationInstanceSchema,
} from "./models/xamz-target-reboot-replication-instance.js";
export {
  XAmzTargetRefreshSchemas,
  xAmzTargetRefreshSchemasSchema,
} from "./models/xamz-target-refresh-schemas.js";
export {
  XAmzTargetReloadReplicationTables,
  xAmzTargetReloadReplicationTablesSchema,
} from "./models/xamz-target-reload-replication-tables.js";
export { XAmzTargetReloadTables, xAmzTargetReloadTablesSchema } from "./models/xamz-target-reload-tables.js";
export {
  XAmzTargetRemoveTagsFromResource,
  xAmzTargetRemoveTagsFromResourceSchema,
} from "./models/xamz-target-remove-tags-from-resource.js";
export {
  XAmzTargetRunFleetAdvisorLsaAnalysis,
  xAmzTargetRunFleetAdvisorLsaAnalysisSchema,
} from "./models/xamz-target-run-fleet-advisor-lsa-analysis.js";
export {
  XAmzTargetStartDataMigration,
  xAmzTargetStartDataMigrationSchema,
} from "./models/xamz-target-start-data-migration.js";
export {
  XAmzTargetStartExtensionPackAssociation,
  xAmzTargetStartExtensionPackAssociationSchema,
} from "./models/xamz-target-start-extension-pack-association.js";
export {
  XAmzTargetStartMetadataModelAssessment,
  xAmzTargetStartMetadataModelAssessmentSchema,
} from "./models/xamz-target-start-metadata-model-assessment.js";
export {
  XAmzTargetStartMetadataModelConversion,
  xAmzTargetStartMetadataModelConversionSchema,
} from "./models/xamz-target-start-metadata-model-conversion.js";
export {
  XAmzTargetStartMetadataModelCreation,
  xAmzTargetStartMetadataModelCreationSchema,
} from "./models/xamz-target-start-metadata-model-creation.js";
export {
  XAmzTargetStartMetadataModelExportAsScript,
  xAmzTargetStartMetadataModelExportAsScriptSchema,
} from "./models/xamz-target-start-metadata-model-export-as-script.js";
export {
  XAmzTargetStartMetadataModelExportToTarget,
  xAmzTargetStartMetadataModelExportToTargetSchema,
} from "./models/xamz-target-start-metadata-model-export-to-target.js";
export {
  XAmzTargetStartMetadataModelImport,
  xAmzTargetStartMetadataModelImportSchema,
} from "./models/xamz-target-start-metadata-model-import.js";
export {
  XAmzTargetStartRecommendations,
  xAmzTargetStartRecommendationsSchema,
} from "./models/xamz-target-start-recommendations.js";
export {
  XAmzTargetStartReplication,
  xAmzTargetStartReplicationSchema,
} from "./models/xamz-target-start-replication.js";
export {
  XAmzTargetStartReplicationTask,
  xAmzTargetStartReplicationTaskSchema,
} from "./models/xamz-target-start-replication-task.js";
export {
  XAmzTargetStartReplicationTaskAssessment,
  xAmzTargetStartReplicationTaskAssessmentSchema,
} from "./models/xamz-target-start-replication-task-assessment.js";
export {
  XAmzTargetStartReplicationTaskAssessmentRun,
  xAmzTargetStartReplicationTaskAssessmentRunSchema,
} from "./models/xamz-target-start-replication-task-assessment-run.js";
export {
  XAmzTargetStopDataMigration,
  xAmzTargetStopDataMigrationSchema,
} from "./models/xamz-target-stop-data-migration.js";
export {
  XAmzTargetStopReplication,
  xAmzTargetStopReplicationSchema,
} from "./models/xamz-target-stop-replication.js";
export {
  XAmzTargetStopReplicationTask,
  xAmzTargetStopReplicationTaskSchema,
} from "./models/xamz-target-stop-replication-task.js";
export {
  XAmzTargetTestConnection,
  xAmzTargetTestConnectionSchema,
} from "./models/xamz-target-test-connection.js";
export {
  XAmzTargetUpdateSubscriptionsToEventBridge,
  xAmzTargetUpdateSubscriptionsToEventBridgeSchema,
} from "./models/xamz-target-update-subscriptions-to-event-bridge.js";

export {
  CoreError as AmazonDmsError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
