# Reference

> Source: [AmazonDmsClient](src/client.ts)

## AwsDatabaseMigrationService

> Source: [AwsDatabaseMigrationService](src/resources/aws-database-migration-service.ts)

<details>
<summary><code>addTagsToResource(request: AwsDatabaseMigrationService.AddTagsToResourceRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.AddTagsToResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds metadata tags to an DMS resource, including replication instance, endpoint, subnet group, and migration task. These tags can also be used with cost allocation reporting to track cost associated with DMS resources, or used in a Condition statement in an IAM policy for DMS. For more information, see Tag data type description.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.addTagsToResource({
    xAmzTarget: XAmzTarget.AmazonDmSv20160101AddTagsToResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.AddTagsToResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .addTagsToResource({ xAmzTarget: XAmzTarget.AmazonDmSv20160101AddTagsToResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.addTagsToResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.AddTagsToResourceError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.addTagsToResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.AddTagsToResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>applyPendingMaintenanceAction(request: AwsDatabaseMigrationService.ApplyPendingMaintenanceActionRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.ApplyPendingMaintenanceActionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Applies a pending maintenance action to a resource (for example, to a replication instance).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.applyPendingMaintenanceAction({
    xAmzTarget: XAmzTargetApplyPendingMaintenanceAction.AmazonDmSv20160101ApplyPendingMaintenanceAction,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.ApplyPendingMaintenanceActionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .applyPendingMaintenanceAction({
    xAmzTarget: XAmzTargetApplyPendingMaintenanceAction.AmazonDmSv20160101ApplyPendingMaintenanceAction,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetApplyPendingMaintenanceAction](src/models/xamz-target-apply-pending-maintenance-action.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.applyPendingMaintenanceAction(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.ApplyPendingMaintenanceActionError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.applyPendingMaintenanceAction(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.ApplyPendingMaintenanceActionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchStartRecommendations(request: AwsDatabaseMigrationService.BatchStartRecommendationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.BatchStartRecommendationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor; resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support. Starts the analysis of up to 20 source databases to recommend target engines for each source database. This is a batch version of StartRecommendations. The result of analysis of each source database is reported individually in the response. Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of 200.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.batchStartRecommendations({
    xAmzTarget: XAmzTargetBatchStartRecommendations.AmazonDmSv20160101BatchStartRecommendations,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.BatchStartRecommendationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .batchStartRecommendations({
    xAmzTarget: XAmzTargetBatchStartRecommendations.AmazonDmSv20160101BatchStartRecommendations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetBatchStartRecommendations](src/models/xamz-target-batch-start-recommendations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.batchStartRecommendations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.BatchStartRecommendationsError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.batchStartRecommendations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.BatchStartRecommendationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>cancelReplicationTaskAssessmentRun(request: AwsDatabaseMigrationService.CancelReplicationTaskAssessmentRunRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.CancelReplicationTaskAssessmentRunError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels a single premigration assessment run. This operation prevents any individual assessments from running if they haven't started running. It also attempts to cancel any individual assessments that are currently running.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.cancelReplicationTaskAssessmentRun({
    xAmzTarget:
      XAmzTargetCancelReplicationTaskAssessmentRun.AmazonDmSv20160101CancelReplicationTaskAssessmentRun,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.CancelReplicationTaskAssessmentRunError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .cancelReplicationTaskAssessmentRun({
    xAmzTarget:
      XAmzTargetCancelReplicationTaskAssessmentRun.AmazonDmSv20160101CancelReplicationTaskAssessmentRun,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCancelReplicationTaskAssessmentRun](src/models/xamz-target-cancel-replication-task-assessment-run.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.cancelReplicationTaskAssessmentRun(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.CancelReplicationTaskAssessmentRunError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.cancelReplicationTaskAssessmentRun(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.CancelReplicationTaskAssessmentRunError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createEndpoint(request: AwsDatabaseMigrationService.CreateEndpointRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.CreateEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an endpoint using the provided settings. For a MySQL source or target endpoint, don't explicitly specify the database using the DatabaseName request parameter on the CreateEndpoint API call. Specifying DatabaseName when you create a MySQL endpoint replicates all the task tables to this single database. For MySQL endpoints, you specify the database only when you specify the schema in the table-mapping rules of the DMS task.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.createEndpoint({
    xAmzTarget: XAmzTargetCreateEndpoint.AmazonDmSv20160101CreateEndpoint,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.CreateEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .createEndpoint({ xAmzTarget: XAmzTargetCreateEndpoint.AmazonDmSv20160101CreateEndpoint })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateEndpoint](src/models/xamz-target-create-endpoint.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.createEndpoint(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.CreateEndpointError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.createEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.CreateEndpointError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createEventSubscription(request: AwsDatabaseMigrationService.CreateEventSubscriptionRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.CreateEventSubscriptionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an DMS event notification subscription. You can specify the type of source (SourceType) you want to be notified of, provide a list of DMS source IDs (SourceIds) that triggers the events, and provide a list of event categories (EventCategories) for events you want to be notified of. If you specify both the SourceType and SourceIds, such as SourceType = replication-instance and SourceIdentifier = my-replinstance, you will be notified of all the replication instance events for the specified source. If you specify a SourceType but don't specify a SourceIdentifier, you receive notice of the events for that source type for all your DMS sources. If you don't specify either SourceType nor SourceIdentifier, you will be notified of events generated from all DMS sources belonging to your customer account. For more information about DMS events, see Working with Events and Notifications in the Database Migration Service User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.createEventSubscription({
    xAmzTarget: XAmzTargetCreateEventSubscription.AmazonDmSv20160101CreateEventSubscription,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.CreateEventSubscriptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .createEventSubscription({
    xAmzTarget: XAmzTargetCreateEventSubscription.AmazonDmSv20160101CreateEventSubscription,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateEventSubscription](src/models/xamz-target-create-event-subscription.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.createEventSubscription(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.CreateEventSubscriptionError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.createEventSubscription(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.CreateEventSubscriptionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createFleetAdvisorCollector(request: AwsDatabaseMigrationService.CreateFleetAdvisorCollectorRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.CreateFleetAdvisorCollectorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor; resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support. Creates a Fleet Advisor collector using the specified parameters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.createFleetAdvisorCollector({
    xAmzTarget: XAmzTargetCreateFleetAdvisorCollector.AmazonDmSv20160101CreateFleetAdvisorCollector,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.CreateFleetAdvisorCollectorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .createFleetAdvisorCollector({
    xAmzTarget: XAmzTargetCreateFleetAdvisorCollector.AmazonDmSv20160101CreateFleetAdvisorCollector,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateFleetAdvisorCollector](src/models/xamz-target-create-fleet-advisor-collector.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.createFleetAdvisorCollector(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.CreateFleetAdvisorCollectorError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.createFleetAdvisorCollector(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.CreateFleetAdvisorCollectorError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createReplicationInstance(request: AwsDatabaseMigrationService.CreateReplicationInstanceRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.CreateReplicationInstanceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates the replication instance using the specified parameters. DMS requires that your account have certain roles with appropriate permissions before you can create a replication instance. For information on the required roles, see Creating the IAM Roles to Use With the CLI and DMS API. For information on the required permissions, see IAM Permissions Needed to Use DMS. If you don't specify a version when creating a replication instance, DMS will create the instance using the default engine version. For information about the default engine version, see Release Notes.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.createReplicationInstance({
    xAmzTarget: XAmzTargetCreateReplicationInstance.AmazonDmSv20160101CreateReplicationInstance,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.CreateReplicationInstanceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .createReplicationInstance({
    xAmzTarget: XAmzTargetCreateReplicationInstance.AmazonDmSv20160101CreateReplicationInstance,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateReplicationInstance](src/models/xamz-target-create-replication-instance.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.createReplicationInstance(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.CreateReplicationInstanceError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.createReplicationInstance(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.CreateReplicationInstanceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createReplicationSubnetGroup(request: AwsDatabaseMigrationService.CreateReplicationSubnetGroupRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.CreateReplicationSubnetGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a replication subnet group given a list of the subnet IDs in a VPC. The VPC needs to have at least one subnet in at least two availability zones in the Amazon Web Services Region, otherwise the service will throw a ReplicationSubnetGroupDoesNotCoverEnoughAZs exception. If a replication subnet group exists in your Amazon Web Services account, the CreateReplicationSubnetGroup action returns the following error message: The Replication Subnet Group already exists. In this case, delete the existing replication subnet group. To do so, use the DeleteReplicationSubnetGroup action. Optionally, choose Subnet groups in the DMS console, then choose your subnet group. Next, choose Delete from Actions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.createReplicationSubnetGroup({
    xAmzTarget: XAmzTargetCreateReplicationSubnetGroup.AmazonDmSv20160101CreateReplicationSubnetGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.CreateReplicationSubnetGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .createReplicationSubnetGroup({
    xAmzTarget: XAmzTargetCreateReplicationSubnetGroup.AmazonDmSv20160101CreateReplicationSubnetGroup,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateReplicationSubnetGroup](src/models/xamz-target-create-replication-subnet-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.createReplicationSubnetGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.CreateReplicationSubnetGroupError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.createReplicationSubnetGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.CreateReplicationSubnetGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createReplicationTask(request: AwsDatabaseMigrationService.CreateReplicationTaskRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.CreateReplicationTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a replication task using the specified parameters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.createReplicationTask({
    xAmzTarget: XAmzTargetCreateReplicationTask.AmazonDmSv20160101CreateReplicationTask,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.CreateReplicationTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .createReplicationTask({
    xAmzTarget: XAmzTargetCreateReplicationTask.AmazonDmSv20160101CreateReplicationTask,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateReplicationTask](src/models/xamz-target-create-replication-task.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.createReplicationTask(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.CreateReplicationTaskError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.createReplicationTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.CreateReplicationTaskError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteCertificate(request: AwsDatabaseMigrationService.DeleteCertificateRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.DeleteCertificateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified certificate.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.deleteCertificate({
    xAmzTarget: XAmzTargetDeleteCertificate.AmazonDmSv20160101DeleteCertificate,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.DeleteCertificateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .deleteCertificate({ xAmzTarget: XAmzTargetDeleteCertificate.AmazonDmSv20160101DeleteCertificate })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteCertificate](src/models/xamz-target-delete-certificate.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.deleteCertificate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.DeleteCertificateError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.deleteCertificate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.DeleteCertificateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteConnection(request: AwsDatabaseMigrationService.DeleteConnectionRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.DeleteConnectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the connection between a replication instance and an endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.deleteConnection({
    xAmzTarget: XAmzTargetDeleteConnection.AmazonDmSv20160101DeleteConnection,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.DeleteConnectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .deleteConnection({ xAmzTarget: XAmzTargetDeleteConnection.AmazonDmSv20160101DeleteConnection })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteConnection](src/models/xamz-target-delete-connection.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.deleteConnection(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.DeleteConnectionError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.deleteConnection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.DeleteConnectionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteEndpoint(request: AwsDatabaseMigrationService.DeleteEndpointRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.DeleteEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified endpoint. All tasks associated with the endpoint must be deleted before you can delete the endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.deleteEndpoint({
    xAmzTarget: XAmzTargetDeleteEndpoint.AmazonDmSv20160101DeleteEndpoint,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.DeleteEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .deleteEndpoint({ xAmzTarget: XAmzTargetDeleteEndpoint.AmazonDmSv20160101DeleteEndpoint })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteEndpoint](src/models/xamz-target-delete-endpoint.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.deleteEndpoint(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.DeleteEndpointError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.deleteEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.DeleteEndpointError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteEventSubscription(request: AwsDatabaseMigrationService.DeleteEventSubscriptionRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.DeleteEventSubscriptionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an DMS event subscription.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.deleteEventSubscription({
    xAmzTarget: XAmzTargetDeleteEventSubscription.AmazonDmSv20160101DeleteEventSubscription,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.DeleteEventSubscriptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .deleteEventSubscription({
    xAmzTarget: XAmzTargetDeleteEventSubscription.AmazonDmSv20160101DeleteEventSubscription,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteEventSubscription](src/models/xamz-target-delete-event-subscription.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.deleteEventSubscription(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.DeleteEventSubscriptionError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.deleteEventSubscription(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.DeleteEventSubscriptionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteFleetAdvisorCollector(request: AwsDatabaseMigrationService.DeleteFleetAdvisorCollectorRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.DeleteFleetAdvisorCollectorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor; resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support. Deletes the specified Fleet Advisor collector.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.deleteFleetAdvisorCollector({
    xAmzTarget: XAmzTargetDeleteFleetAdvisorCollector.AmazonDmSv20160101DeleteFleetAdvisorCollector,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.DeleteFleetAdvisorCollectorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .deleteFleetAdvisorCollector({
    xAmzTarget: XAmzTargetDeleteFleetAdvisorCollector.AmazonDmSv20160101DeleteFleetAdvisorCollector,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteFleetAdvisorCollector](src/models/xamz-target-delete-fleet-advisor-collector.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.deleteFleetAdvisorCollector(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.DeleteFleetAdvisorCollectorError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.deleteFleetAdvisorCollector(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.DeleteFleetAdvisorCollectorError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteFleetAdvisorDatabases(request: AwsDatabaseMigrationService.DeleteFleetAdvisorDatabasesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.DeleteFleetAdvisorDatabasesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor; resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support. Deletes the specified Fleet Advisor collector databases.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.deleteFleetAdvisorDatabases({
    xAmzTarget: XAmzTargetDeleteFleetAdvisorDatabases.AmazonDmSv20160101DeleteFleetAdvisorDatabases,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.DeleteFleetAdvisorDatabasesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .deleteFleetAdvisorDatabases({
    xAmzTarget: XAmzTargetDeleteFleetAdvisorDatabases.AmazonDmSv20160101DeleteFleetAdvisorDatabases,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteFleetAdvisorDatabases](src/models/xamz-target-delete-fleet-advisor-databases.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.deleteFleetAdvisorDatabases(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.DeleteFleetAdvisorDatabasesError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.deleteFleetAdvisorDatabases(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.DeleteFleetAdvisorDatabasesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteReplicationInstance(request: AwsDatabaseMigrationService.DeleteReplicationInstanceRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.DeleteReplicationInstanceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified replication instance. You must delete any migration tasks that are associated with the replication instance before you can delete it.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.deleteReplicationInstance({
    xAmzTarget: XAmzTargetDeleteReplicationInstance.AmazonDmSv20160101DeleteReplicationInstance,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.DeleteReplicationInstanceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .deleteReplicationInstance({
    xAmzTarget: XAmzTargetDeleteReplicationInstance.AmazonDmSv20160101DeleteReplicationInstance,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteReplicationInstance](src/models/xamz-target-delete-replication-instance.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.deleteReplicationInstance(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.DeleteReplicationInstanceError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.deleteReplicationInstance(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.DeleteReplicationInstanceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteReplicationSubnetGroup(request: AwsDatabaseMigrationService.DeleteReplicationSubnetGroupRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.DeleteReplicationSubnetGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a subnet group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.deleteReplicationSubnetGroup({
    xAmzTarget: XAmzTargetDeleteReplicationSubnetGroup.AmazonDmSv20160101DeleteReplicationSubnetGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.DeleteReplicationSubnetGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .deleteReplicationSubnetGroup({
    xAmzTarget: XAmzTargetDeleteReplicationSubnetGroup.AmazonDmSv20160101DeleteReplicationSubnetGroup,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteReplicationSubnetGroup](src/models/xamz-target-delete-replication-subnet-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.deleteReplicationSubnetGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.DeleteReplicationSubnetGroupError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.deleteReplicationSubnetGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.DeleteReplicationSubnetGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteReplicationTask(request: AwsDatabaseMigrationService.DeleteReplicationTaskRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.DeleteReplicationTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified replication task.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.deleteReplicationTask({
    xAmzTarget: XAmzTargetDeleteReplicationTask.AmazonDmSv20160101DeleteReplicationTask,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.DeleteReplicationTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .deleteReplicationTask({
    xAmzTarget: XAmzTargetDeleteReplicationTask.AmazonDmSv20160101DeleteReplicationTask,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteReplicationTask](src/models/xamz-target-delete-replication-task.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.deleteReplicationTask(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.DeleteReplicationTaskError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.deleteReplicationTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.DeleteReplicationTaskError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteReplicationTaskAssessmentRun(request: AwsDatabaseMigrationService.DeleteReplicationTaskAssessmentRunRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.DeleteReplicationTaskAssessmentRunError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the record of a single premigration assessment run. This operation removes all metadata that DMS maintains about this assessment run. However, the operation leaves untouched all information about this assessment run that is stored in your Amazon S3 bucket.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.deleteReplicationTaskAssessmentRun({
    xAmzTarget:
      XAmzTargetDeleteReplicationTaskAssessmentRun.AmazonDmSv20160101DeleteReplicationTaskAssessmentRun,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.DeleteReplicationTaskAssessmentRunError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .deleteReplicationTaskAssessmentRun({
    xAmzTarget:
      XAmzTargetDeleteReplicationTaskAssessmentRun.AmazonDmSv20160101DeleteReplicationTaskAssessmentRun,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteReplicationTaskAssessmentRun](src/models/xamz-target-delete-replication-task-assessment-run.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.deleteReplicationTaskAssessmentRun(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.DeleteReplicationTaskAssessmentRunError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.deleteReplicationTaskAssessmentRun(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.DeleteReplicationTaskAssessmentRunError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAccountAttributes(request: AwsDatabaseMigrationService.DescribeAccountAttributesRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all of the DMS attributes for a customer account. These attributes include DMS quotas for the account and a unique account identifier in a particular DMS region. DMS quotas include a list of resource quotas supported by the account, such as the number of replication instances allowed. The description for each resource quota, includes the quota name, current usage toward that quota, and the quota's maximum value. DMS uses the unique account identifier to name each artifact used by DMS in the given region. This command does not take any parameters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.describeAccountAttributes({
    xAmzTarget: XAmzTargetDescribeAccountAttributes.AmazonDmSv20160101DescribeAccountAttributes,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .describeAccountAttributes({
    xAmzTarget: XAmzTargetDescribeAccountAttributes.AmazonDmSv20160101DescribeAccountAttributes,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeAccountAttributes](src/models/xamz-target-describe-account-attributes.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.describeAccountAttributes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.awsDatabaseMigrationService.describeAccountAttributes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeApplicableIndividualAssessments(request: AwsDatabaseMigrationService.DescribeApplicableIndividualAssessmentsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.DescribeApplicableIndividualAssessmentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides a list of individual assessments that you can specify for a new premigration assessment run, given one or more parameters. If you specify an existing migration task, this operation provides the default individual assessments you can specify for that task. Otherwise, the specified parameters model elements of a possible migration task on which to base a premigration assessment run. To use these migration task modeling parameters, you must specify an existing replication instance, a source database engine, a target database engine, and a migration type. This combination of parameters potentially limits the default individual assessments available for an assessment run created for a corresponding migration task. If you specify no parameters, this operation provides a list of all possible individual assessments that you can specify for an assessment run. If you specify any one of the task modeling parameters, you must specify all of them or the operation cannot provide a list of individual assessments. The only parameter that you can specify alone is for an existing migration task. The specified task definition then determines the default list of individual assessments that yo

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.describeApplicableIndividualAssessments({
    xAmzTarget:
      XAmzTargetDescribeApplicableIndividualAssessments.AmazonDmSv20160101DescribeApplicableIndividualAssessments,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.DescribeApplicableIndividualAssessmentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .describeApplicableIndividualAssessments({
    xAmzTarget:
      XAmzTargetDescribeApplicableIndividualAssessments.AmazonDmSv20160101DescribeApplicableIndividualAssessments,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeApplicableIndividualAssessments](src/models/xamz-target-describe-applicable-individual-assessments.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.describeApplicableIndividualAssessments(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.DescribeApplicableIndividualAssessmentsError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.describeApplicableIndividualAssessments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.DescribeApplicableIndividualAssessmentsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeCertificates(request: AwsDatabaseMigrationService.DescribeCertificatesRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.DescribeCertificatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides a description of the certificate.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.describeCertificates({
    xAmzTarget: XAmzTargetDescribeCertificates.AmazonDmSv20160101DescribeCertificates,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.DescribeCertificatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .describeCertificates({ xAmzTarget: XAmzTargetDescribeCertificates.AmazonDmSv20160101DescribeCertificates })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeCertificates](src/models/xamz-target-describe-certificates.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.describeCertificates(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.DescribeCertificatesError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.describeCertificates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.DescribeCertificatesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeConnections(request: AwsDatabaseMigrationService.DescribeConnectionsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.DescribeConnectionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the status of the connections that have been made between the replication instance and an endpoint. Connections are created when you test an endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.describeConnections({
    xAmzTarget: XAmzTargetDescribeConnections.AmazonDmSv20160101DescribeConnections,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.DescribeConnectionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .describeConnections({ xAmzTarget: XAmzTargetDescribeConnections.AmazonDmSv20160101DescribeConnections })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeConnections](src/models/xamz-target-describe-connections.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.describeConnections(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.DescribeConnectionsError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.describeConnections(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.DescribeConnectionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeEndpointSettings(request: AwsDatabaseMigrationService.DescribeEndpointSettingsRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the possible endpoint settings available when you create an endpoint for a specific database engine.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.describeEndpointSettings({
    xAmzTarget: XAmzTargetDescribeEndpointSettings.AmazonDmSv20160101DescribeEndpointSettings,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .describeEndpointSettings({
    xAmzTarget: XAmzTargetDescribeEndpointSettings.AmazonDmSv20160101DescribeEndpointSettings,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeEndpointSettings](src/models/xamz-target-describe-endpoint-settings.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.describeEndpointSettings(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.awsDatabaseMigrationService.describeEndpointSettings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeEndpointTypes(request: AwsDatabaseMigrationService.DescribeEndpointTypesRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the type of endpoints available.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.describeEndpointTypes({
    xAmzTarget: XAmzTargetDescribeEndpointTypes.AmazonDmSv20160101DescribeEndpointTypes,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .describeEndpointTypes({
    xAmzTarget: XAmzTargetDescribeEndpointTypes.AmazonDmSv20160101DescribeEndpointTypes,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeEndpointTypes](src/models/xamz-target-describe-endpoint-types.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.describeEndpointTypes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.awsDatabaseMigrationService.describeEndpointTypes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeEndpoints(request: AwsDatabaseMigrationService.DescribeEndpointsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.DescribeEndpointsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the endpoints for your account in the current region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.describeEndpoints({
    xAmzTarget: XAmzTargetDescribeEndpoints.AmazonDmSv20160101DescribeEndpoints,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.DescribeEndpointsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .describeEndpoints({ xAmzTarget: XAmzTargetDescribeEndpoints.AmazonDmSv20160101DescribeEndpoints })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeEndpoints](src/models/xamz-target-describe-endpoints.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.describeEndpoints(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.DescribeEndpointsError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.describeEndpoints(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.DescribeEndpointsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeEventCategories(request: AwsDatabaseMigrationService.DescribeEventCategoriesRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists categories for all event source types, or, if specified, for a specified source type. You can see a list of the event categories and source types in Working with Events and Notifications in the Database Migration Service User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.describeEventCategories({
    xAmzTarget: XAmzTargetDescribeEventCategories.AmazonDmSv20160101DescribeEventCategories,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .describeEventCategories({
    xAmzTarget: XAmzTargetDescribeEventCategories.AmazonDmSv20160101DescribeEventCategories,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeEventCategories](src/models/xamz-target-describe-event-categories.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.describeEventCategories(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.awsDatabaseMigrationService.describeEventCategories(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeEventSubscriptions(request: AwsDatabaseMigrationService.DescribeEventSubscriptionsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.DescribeEventSubscriptionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all the event subscriptions for a customer account. The description of a subscription includes SubscriptionName, SNSTopicARN, CustomerID, SourceType, SourceID, CreationTime, and Status. If you specify SubscriptionName, this action lists the description for that subscription.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.describeEventSubscriptions({
    xAmzTarget: XAmzTargetDescribeEventSubscriptions.AmazonDmSv20160101DescribeEventSubscriptions,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.DescribeEventSubscriptionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .describeEventSubscriptions({
    xAmzTarget: XAmzTargetDescribeEventSubscriptions.AmazonDmSv20160101DescribeEventSubscriptions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeEventSubscriptions](src/models/xamz-target-describe-event-subscriptions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.describeEventSubscriptions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.DescribeEventSubscriptionsError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.describeEventSubscriptions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.DescribeEventSubscriptionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeEvents(request: AwsDatabaseMigrationService.DescribeEventsRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists events for a given source identifier and source type. You can also specify a start and end time. For more information on DMS events, see Working with Events and Notifications in the Database Migration Service User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.describeEvents({
    xAmzTarget: XAmzTargetDescribeEvents.AmazonDmSv20160101DescribeEvents,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .describeEvents({ xAmzTarget: XAmzTargetDescribeEvents.AmazonDmSv20160101DescribeEvents })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeEvents](src/models/xamz-target-describe-events.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.describeEvents(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.awsDatabaseMigrationService.describeEvents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeFleetAdvisorCollectors(request: AwsDatabaseMigrationService.DescribeFleetAdvisorCollectorsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.DescribeFleetAdvisorCollectorsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor; resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support. Returns a list of the Fleet Advisor collectors in your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.describeFleetAdvisorCollectors({
    xAmzTarget: XAmzTargetDescribeFleetAdvisorCollectors.AmazonDmSv20160101DescribeFleetAdvisorCollectors,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.DescribeFleetAdvisorCollectorsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .describeFleetAdvisorCollectors({
    xAmzTarget: XAmzTargetDescribeFleetAdvisorCollectors.AmazonDmSv20160101DescribeFleetAdvisorCollectors,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeFleetAdvisorCollectors](src/models/xamz-target-describe-fleet-advisor-collectors.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.describeFleetAdvisorCollectors(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.DescribeFleetAdvisorCollectorsError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.describeFleetAdvisorCollectors(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.DescribeFleetAdvisorCollectorsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeFleetAdvisorDatabases(request: AwsDatabaseMigrationService.DescribeFleetAdvisorDatabasesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.DescribeFleetAdvisorDatabasesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor; resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support. Returns a list of Fleet Advisor databases in your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.describeFleetAdvisorDatabases({
    xAmzTarget: XAmzTargetDescribeFleetAdvisorDatabases.AmazonDmSv20160101DescribeFleetAdvisorDatabases,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.DescribeFleetAdvisorDatabasesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .describeFleetAdvisorDatabases({
    xAmzTarget: XAmzTargetDescribeFleetAdvisorDatabases.AmazonDmSv20160101DescribeFleetAdvisorDatabases,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeFleetAdvisorDatabases](src/models/xamz-target-describe-fleet-advisor-databases.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.describeFleetAdvisorDatabases(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.DescribeFleetAdvisorDatabasesError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.describeFleetAdvisorDatabases(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.DescribeFleetAdvisorDatabasesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeFleetAdvisorLsaAnalysis(request: AwsDatabaseMigrationService.DescribeFleetAdvisorLsaAnalysisRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.DescribeFleetAdvisorLsaAnalysisError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor; resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support. Provides descriptions of large-scale assessment (LSA) analyses produced by your Fleet Advisor collectors.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.describeFleetAdvisorLsaAnalysis({
    xAmzTarget: XAmzTargetDescribeFleetAdvisorLsaAnalysis.AmazonDmSv20160101DescribeFleetAdvisorLsaAnalysis,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.DescribeFleetAdvisorLsaAnalysisError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .describeFleetAdvisorLsaAnalysis({
    xAmzTarget: XAmzTargetDescribeFleetAdvisorLsaAnalysis.AmazonDmSv20160101DescribeFleetAdvisorLsaAnalysis,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeFleetAdvisorLsaAnalysis](src/models/xamz-target-describe-fleet-advisor-lsa-analysis.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.describeFleetAdvisorLsaAnalysis(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.DescribeFleetAdvisorLsaAnalysisError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.describeFleetAdvisorLsaAnalysis(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.DescribeFleetAdvisorLsaAnalysisError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeFleetAdvisorSchemaObjectSummary(request: AwsDatabaseMigrationService.DescribeFleetAdvisorSchemaObjectSummaryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.DescribeFleetAdvisorSchemaObjectSummaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor; resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support. Provides descriptions of the schemas discovered by your Fleet Advisor collectors.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.describeFleetAdvisorSchemaObjectSummary({
    xAmzTarget:
      XAmzTargetDescribeFleetAdvisorSchemaObjectSummary.AmazonDmSv20160101DescribeFleetAdvisorSchemaObjectSummary,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.DescribeFleetAdvisorSchemaObjectSummaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .describeFleetAdvisorSchemaObjectSummary({
    xAmzTarget:
      XAmzTargetDescribeFleetAdvisorSchemaObjectSummary.AmazonDmSv20160101DescribeFleetAdvisorSchemaObjectSummary,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeFleetAdvisorSchemaObjectSummary](src/models/xamz-target-describe-fleet-advisor-schema-object-summary.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.describeFleetAdvisorSchemaObjectSummary(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.DescribeFleetAdvisorSchemaObjectSummaryError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.describeFleetAdvisorSchemaObjectSummary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.DescribeFleetAdvisorSchemaObjectSummaryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeFleetAdvisorSchemas(request: AwsDatabaseMigrationService.DescribeFleetAdvisorSchemasRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.DescribeFleetAdvisorSchemasError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor; resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support. Returns a list of schemas detected by Fleet Advisor Collectors in your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.describeFleetAdvisorSchemas({
    xAmzTarget: XAmzTargetDescribeFleetAdvisorSchemas.AmazonDmSv20160101DescribeFleetAdvisorSchemas,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.DescribeFleetAdvisorSchemasError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .describeFleetAdvisorSchemas({
    xAmzTarget: XAmzTargetDescribeFleetAdvisorSchemas.AmazonDmSv20160101DescribeFleetAdvisorSchemas,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeFleetAdvisorSchemas](src/models/xamz-target-describe-fleet-advisor-schemas.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.describeFleetAdvisorSchemas(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.DescribeFleetAdvisorSchemasError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.describeFleetAdvisorSchemas(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.DescribeFleetAdvisorSchemasError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeOrderableReplicationInstances(request: AwsDatabaseMigrationService.DescribeOrderableReplicationInstancesRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the replication instance types that can be created in the specified region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.describeOrderableReplicationInstances({
    xAmzTarget:
      XAmzTargetDescribeOrderableReplicationInstances.AmazonDmSv20160101DescribeOrderableReplicationInstances,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .describeOrderableReplicationInstances({
    xAmzTarget:
      XAmzTargetDescribeOrderableReplicationInstances.AmazonDmSv20160101DescribeOrderableReplicationInstances,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeOrderableReplicationInstances](src/models/xamz-target-describe-orderable-replication-instances.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.describeOrderableReplicationInstances(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.awsDatabaseMigrationService.describeOrderableReplicationInstances(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describePendingMaintenanceActions(request: AwsDatabaseMigrationService.DescribePendingMaintenanceActionsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.DescribePendingMaintenanceActionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of upcoming maintenance events for replication instances in your account in the current Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.describePendingMaintenanceActions({
    xAmzTarget:
      XAmzTargetDescribePendingMaintenanceActions.AmazonDmSv20160101DescribePendingMaintenanceActions,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.DescribePendingMaintenanceActionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .describePendingMaintenanceActions({
    xAmzTarget:
      XAmzTargetDescribePendingMaintenanceActions.AmazonDmSv20160101DescribePendingMaintenanceActions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribePendingMaintenanceActions](src/models/xamz-target-describe-pending-maintenance-actions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.describePendingMaintenanceActions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.DescribePendingMaintenanceActionsError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.describePendingMaintenanceActions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.DescribePendingMaintenanceActionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeRecommendationLimitations(request: AwsDatabaseMigrationService.DescribeRecommendationLimitationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.DescribeRecommendationLimitationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor; resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support. Returns a paginated list of limitations for recommendations of target Amazon Web Services engines.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.describeRecommendationLimitations({
    xAmzTarget:
      XAmzTargetDescribeRecommendationLimitations.AmazonDmSv20160101DescribeRecommendationLimitations,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.DescribeRecommendationLimitationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .describeRecommendationLimitations({
    xAmzTarget:
      XAmzTargetDescribeRecommendationLimitations.AmazonDmSv20160101DescribeRecommendationLimitations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeRecommendationLimitations](src/models/xamz-target-describe-recommendation-limitations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.describeRecommendationLimitations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.DescribeRecommendationLimitationsError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.describeRecommendationLimitations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.DescribeRecommendationLimitationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeRecommendations(request: AwsDatabaseMigrationService.DescribeRecommendationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.DescribeRecommendationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor; resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support. Returns a paginated list of target engine recommendations for your source databases.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.describeRecommendations({
    xAmzTarget: XAmzTargetDescribeRecommendations.AmazonDmSv20160101DescribeRecommendations,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.DescribeRecommendationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .describeRecommendations({
    xAmzTarget: XAmzTargetDescribeRecommendations.AmazonDmSv20160101DescribeRecommendations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeRecommendations](src/models/xamz-target-describe-recommendations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.describeRecommendations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.DescribeRecommendationsError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.describeRecommendations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.DescribeRecommendationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeRefreshSchemasStatus(request: AwsDatabaseMigrationService.DescribeRefreshSchemasStatusRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.DescribeRefreshSchemasStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the status of the RefreshSchemas operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.describeRefreshSchemasStatus({
    xAmzTarget: XAmzTargetDescribeRefreshSchemasStatus.AmazonDmSv20160101DescribeRefreshSchemasStatus,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.DescribeRefreshSchemasStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .describeRefreshSchemasStatus({
    xAmzTarget: XAmzTargetDescribeRefreshSchemasStatus.AmazonDmSv20160101DescribeRefreshSchemasStatus,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeRefreshSchemasStatus](src/models/xamz-target-describe-refresh-schemas-status.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.describeRefreshSchemasStatus(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.DescribeRefreshSchemasStatusError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.describeRefreshSchemasStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.DescribeRefreshSchemasStatusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeReplicationInstanceTaskLogs(request: AwsDatabaseMigrationService.DescribeReplicationInstanceTaskLogsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.DescribeReplicationInstanceTaskLogsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the task logs for the specified task.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.describeReplicationInstanceTaskLogs({
    xAmzTarget:
      XAmzTargetDescribeReplicationInstanceTaskLogs.AmazonDmSv20160101DescribeReplicationInstanceTaskLogs,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.DescribeReplicationInstanceTaskLogsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .describeReplicationInstanceTaskLogs({
    xAmzTarget:
      XAmzTargetDescribeReplicationInstanceTaskLogs.AmazonDmSv20160101DescribeReplicationInstanceTaskLogs,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeReplicationInstanceTaskLogs](src/models/xamz-target-describe-replication-instance-task-logs.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.describeReplicationInstanceTaskLogs(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.DescribeReplicationInstanceTaskLogsError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.describeReplicationInstanceTaskLogs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.DescribeReplicationInstanceTaskLogsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeReplicationInstances(request: AwsDatabaseMigrationService.DescribeReplicationInstancesRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.DescribeReplicationInstancesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about replication instances for your account in the current region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.describeReplicationInstances({
    xAmzTarget: XAmzTargetDescribeReplicationInstances.AmazonDmSv20160101DescribeReplicationInstances,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.DescribeReplicationInstancesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .describeReplicationInstances({
    xAmzTarget: XAmzTargetDescribeReplicationInstances.AmazonDmSv20160101DescribeReplicationInstances,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeReplicationInstances](src/models/xamz-target-describe-replication-instances.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.describeReplicationInstances(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.DescribeReplicationInstancesError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.describeReplicationInstances(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.DescribeReplicationInstancesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeReplicationSubnetGroups(request: AwsDatabaseMigrationService.DescribeReplicationSubnetGroupsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.DescribeReplicationSubnetGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the replication subnet groups.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.describeReplicationSubnetGroups({
    xAmzTarget: XAmzTargetDescribeReplicationSubnetGroups.AmazonDmSv20160101DescribeReplicationSubnetGroups,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.DescribeReplicationSubnetGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .describeReplicationSubnetGroups({
    xAmzTarget: XAmzTargetDescribeReplicationSubnetGroups.AmazonDmSv20160101DescribeReplicationSubnetGroups,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeReplicationSubnetGroups](src/models/xamz-target-describe-replication-subnet-groups.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.describeReplicationSubnetGroups(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.DescribeReplicationSubnetGroupsError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.describeReplicationSubnetGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.DescribeReplicationSubnetGroupsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeReplicationTaskAssessmentResults(request: AwsDatabaseMigrationService.DescribeReplicationTaskAssessmentResultsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.DescribeReplicationTaskAssessmentResultsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the task assessment results from the Amazon S3 bucket that DMS creates in your Amazon Web Services account. This action always returns the latest results. For more information about DMS task assessments, see Creating a task assessment report in the Database Migration Service User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.describeReplicationTaskAssessmentResults({
    xAmzTarget:
      XAmzTargetDescribeReplicationTaskAssessmentResults.AmazonDmSv20160101DescribeReplicationTaskAssessmentResults,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.DescribeReplicationTaskAssessmentResultsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .describeReplicationTaskAssessmentResults({
    xAmzTarget:
      XAmzTargetDescribeReplicationTaskAssessmentResults.AmazonDmSv20160101DescribeReplicationTaskAssessmentResults,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeReplicationTaskAssessmentResults](src/models/xamz-target-describe-replication-task-assessment-results.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.describeReplicationTaskAssessmentResults(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.DescribeReplicationTaskAssessmentResultsError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.describeReplicationTaskAssessmentResults(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.DescribeReplicationTaskAssessmentResultsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeReplicationTaskAssessmentRuns(request: AwsDatabaseMigrationService.DescribeReplicationTaskAssessmentRunsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.DescribeReplicationTaskAssessmentRunsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a paginated list of premigration assessment runs based on filter settings. These filter settings can specify a combination of premigration assessment runs, migration tasks, replication instances, and assessment run status values. This operation doesn't return information about individual assessments. For this information, see the DescribeReplicationTaskIndividualAssessments operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.describeReplicationTaskAssessmentRuns({
    xAmzTarget:
      XAmzTargetDescribeReplicationTaskAssessmentRuns.AmazonDmSv20160101DescribeReplicationTaskAssessmentRuns,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.DescribeReplicationTaskAssessmentRunsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .describeReplicationTaskAssessmentRuns({
    xAmzTarget:
      XAmzTargetDescribeReplicationTaskAssessmentRuns.AmazonDmSv20160101DescribeReplicationTaskAssessmentRuns,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeReplicationTaskAssessmentRuns](src/models/xamz-target-describe-replication-task-assessment-runs.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.describeReplicationTaskAssessmentRuns(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.DescribeReplicationTaskAssessmentRunsError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.describeReplicationTaskAssessmentRuns(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.DescribeReplicationTaskAssessmentRunsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeReplicationTaskIndividualAssessments(request: AwsDatabaseMigrationService.DescribeReplicationTaskIndividualAssessmentsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.DescribeReplicationTaskIndividualAssessmentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a paginated list of individual assessments based on filter settings. These filter settings can specify a combination of premigration assessment runs, migration tasks, and assessment status values.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.describeReplicationTaskIndividualAssessments({
    xAmzTarget:
      XAmzTargetDescribeReplicationTaskIndividualAssessments.AmazonDmSv20160101DescribeReplicationTaskIndividualAssessments,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.DescribeReplicationTaskIndividualAssessmentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .describeReplicationTaskIndividualAssessments({
    xAmzTarget:
      XAmzTargetDescribeReplicationTaskIndividualAssessments.AmazonDmSv20160101DescribeReplicationTaskIndividualAssessments,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeReplicationTaskIndividualAssessments](src/models/xamz-target-describe-replication-task-individual-assessments.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.describeReplicationTaskIndividualAssessments(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.DescribeReplicationTaskIndividualAssessmentsError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.describeReplicationTaskIndividualAssessments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.DescribeReplicationTaskIndividualAssessmentsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeReplicationTasks(request: AwsDatabaseMigrationService.DescribeReplicationTasksRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.DescribeReplicationTasksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about replication tasks for your account in the current region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.describeReplicationTasks({
    xAmzTarget: XAmzTargetDescribeReplicationTasks.AmazonDmSv20160101DescribeReplicationTasks,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.DescribeReplicationTasksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .describeReplicationTasks({
    xAmzTarget: XAmzTargetDescribeReplicationTasks.AmazonDmSv20160101DescribeReplicationTasks,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeReplicationTasks](src/models/xamz-target-describe-replication-tasks.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.describeReplicationTasks(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.DescribeReplicationTasksError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.describeReplicationTasks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.DescribeReplicationTasksError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeSchemas(request: AwsDatabaseMigrationService.DescribeSchemasRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.DescribeSchemasError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the schema for the specified endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.describeSchemas({
    xAmzTarget: XAmzTargetDescribeSchemas.AmazonDmSv20160101DescribeSchemas,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.DescribeSchemasError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .describeSchemas({ xAmzTarget: XAmzTargetDescribeSchemas.AmazonDmSv20160101DescribeSchemas })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeSchemas](src/models/xamz-target-describe-schemas.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.describeSchemas(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.DescribeSchemasError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.describeSchemas(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.DescribeSchemasError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeTableStatistics(request: AwsDatabaseMigrationService.DescribeTableStatisticsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.DescribeTableStatisticsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns table statistics on the database migration task, including table name, rows inserted, rows updated, and rows deleted. Note that the "last updated" column the DMS console only indicates the time that DMS last updated the table statistics record for a table. It does not indicate the time of the last update to the table.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.describeTableStatistics({
    xAmzTarget: XAmzTargetDescribeTableStatistics.AmazonDmSv20160101DescribeTableStatistics,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.DescribeTableStatisticsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .describeTableStatistics({
    xAmzTarget: XAmzTargetDescribeTableStatistics.AmazonDmSv20160101DescribeTableStatistics,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeTableStatistics](src/models/xamz-target-describe-table-statistics.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.describeTableStatistics(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.DescribeTableStatisticsError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.describeTableStatistics(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.DescribeTableStatisticsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>importCertificate(request: AwsDatabaseMigrationService.ImportCertificateRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.ImportCertificateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Uploads the specified certificate.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.importCertificate({
    xAmzTarget: XAmzTargetImportCertificate.AmazonDmSv20160101ImportCertificate,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.ImportCertificateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .importCertificate({ xAmzTarget: XAmzTargetImportCertificate.AmazonDmSv20160101ImportCertificate })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetImportCertificate](src/models/xamz-target-import-certificate.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.importCertificate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.ImportCertificateError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.importCertificate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.ImportCertificateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource(request: AwsDatabaseMigrationService.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all metadata tags attached to an DMS resource, including replication instance, endpoint, subnet group, and migration task. For more information, see Tag data type description.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.listTagsForResource({
    xAmzTarget: XAmzTargetListTagsForResource.AmazonDmSv20160101ListTagsForResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .listTagsForResource({ xAmzTarget: XAmzTargetListTagsForResource.AmazonDmSv20160101ListTagsForResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTagsForResource](src/models/xamz-target-list-tags-for-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.listTagsForResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.ListTagsForResourceError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyEndpoint(request: AwsDatabaseMigrationService.ModifyEndpointRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.ModifyEndpointError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the specified endpoint. For a MySQL source or target endpoint, don't explicitly specify the database using the DatabaseName request parameter on the ModifyEndpoint API call. Specifying DatabaseName when you modify a MySQL endpoint replicates all the task tables to this single database. For MySQL endpoints, you specify the database only when you specify the schema in the table-mapping rules of the DMS task.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.modifyEndpoint({
    xAmzTarget: XAmzTargetModifyEndpoint.AmazonDmSv20160101ModifyEndpoint,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.ModifyEndpointError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .modifyEndpoint({ xAmzTarget: XAmzTargetModifyEndpoint.AmazonDmSv20160101ModifyEndpoint })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetModifyEndpoint](src/models/xamz-target-modify-endpoint.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.modifyEndpoint(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.ModifyEndpointError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.modifyEndpoint(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.ModifyEndpointError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyEventSubscription(request: AwsDatabaseMigrationService.ModifyEventSubscriptionRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.ModifyEventSubscriptionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies an existing DMS event notification subscription.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.modifyEventSubscription({
    xAmzTarget: XAmzTargetModifyEventSubscription.AmazonDmSv20160101ModifyEventSubscription,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.ModifyEventSubscriptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .modifyEventSubscription({
    xAmzTarget: XAmzTargetModifyEventSubscription.AmazonDmSv20160101ModifyEventSubscription,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetModifyEventSubscription](src/models/xamz-target-modify-event-subscription.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.modifyEventSubscription(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.ModifyEventSubscriptionError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.modifyEventSubscription(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.ModifyEventSubscriptionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyReplicationInstance(request: AwsDatabaseMigrationService.ModifyReplicationInstanceRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.ModifyReplicationInstanceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the replication instance to apply new settings. You can change one or more parameters by specifying these parameters and the new values in the request. Some settings are applied during the maintenance window.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.modifyReplicationInstance({
    xAmzTarget: XAmzTargetModifyReplicationInstance.AmazonDmSv20160101ModifyReplicationInstance,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.ModifyReplicationInstanceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .modifyReplicationInstance({
    xAmzTarget: XAmzTargetModifyReplicationInstance.AmazonDmSv20160101ModifyReplicationInstance,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetModifyReplicationInstance](src/models/xamz-target-modify-replication-instance.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.modifyReplicationInstance(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.ModifyReplicationInstanceError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.modifyReplicationInstance(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.ModifyReplicationInstanceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyReplicationSubnetGroup(request: AwsDatabaseMigrationService.ModifyReplicationSubnetGroupRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.ModifyReplicationSubnetGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the settings for the specified replication subnet group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.modifyReplicationSubnetGroup({
    xAmzTarget: XAmzTargetModifyReplicationSubnetGroup.AmazonDmSv20160101ModifyReplicationSubnetGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.ModifyReplicationSubnetGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .modifyReplicationSubnetGroup({
    xAmzTarget: XAmzTargetModifyReplicationSubnetGroup.AmazonDmSv20160101ModifyReplicationSubnetGroup,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetModifyReplicationSubnetGroup](src/models/xamz-target-modify-replication-subnet-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.modifyReplicationSubnetGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.ModifyReplicationSubnetGroupError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.modifyReplicationSubnetGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.ModifyReplicationSubnetGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyReplicationTask(request: AwsDatabaseMigrationService.ModifyReplicationTaskRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.ModifyReplicationTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the specified replication task. You can't modify the task endpoints. The task must be stopped before you can modify it. For more information about DMS tasks, see Working with Migration Tasks in the Database Migration Service User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.modifyReplicationTask({
    xAmzTarget: XAmzTargetModifyReplicationTask.AmazonDmSv20160101ModifyReplicationTask,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.ModifyReplicationTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .modifyReplicationTask({
    xAmzTarget: XAmzTargetModifyReplicationTask.AmazonDmSv20160101ModifyReplicationTask,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetModifyReplicationTask](src/models/xamz-target-modify-replication-task.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.modifyReplicationTask(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.ModifyReplicationTaskError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.modifyReplicationTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.ModifyReplicationTaskError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>moveReplicationTask(request: AwsDatabaseMigrationService.MoveReplicationTaskRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.MoveReplicationTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Moves a replication task from its current replication instance to a different target replication instance using the specified parameters. The target replication instance must be created with the same or later DMS version as the current replication instance.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.moveReplicationTask({
    xAmzTarget: XAmzTargetMoveReplicationTask.AmazonDmSv20160101MoveReplicationTask,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.MoveReplicationTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .moveReplicationTask({ xAmzTarget: XAmzTargetMoveReplicationTask.AmazonDmSv20160101MoveReplicationTask })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetMoveReplicationTask](src/models/xamz-target-move-replication-task.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.moveReplicationTask(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.MoveReplicationTaskError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.moveReplicationTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.MoveReplicationTaskError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>rebootReplicationInstance(request: AwsDatabaseMigrationService.RebootReplicationInstanceRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.RebootReplicationInstanceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Reboots a replication instance. Rebooting results in a momentary outage, until the replication instance becomes available again.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.rebootReplicationInstance({
    xAmzTarget: XAmzTargetRebootReplicationInstance.AmazonDmSv20160101RebootReplicationInstance,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.RebootReplicationInstanceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .rebootReplicationInstance({
    xAmzTarget: XAmzTargetRebootReplicationInstance.AmazonDmSv20160101RebootReplicationInstance,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRebootReplicationInstance](src/models/xamz-target-reboot-replication-instance.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.rebootReplicationInstance(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.RebootReplicationInstanceError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.rebootReplicationInstance(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.RebootReplicationInstanceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>refreshSchemas(request: AwsDatabaseMigrationService.RefreshSchemasRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.RefreshSchemasError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Populates the schema for the specified endpoint. This is an asynchronous operation and can take several minutes. You can check the status of this operation by calling the DescribeRefreshSchemasStatus operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.refreshSchemas({
    xAmzTarget: XAmzTargetRefreshSchemas.AmazonDmSv20160101RefreshSchemas,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.RefreshSchemasError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .refreshSchemas({ xAmzTarget: XAmzTargetRefreshSchemas.AmazonDmSv20160101RefreshSchemas })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRefreshSchemas](src/models/xamz-target-refresh-schemas.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.refreshSchemas(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.RefreshSchemasError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.refreshSchemas(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.RefreshSchemasError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>reloadTables(request: AwsDatabaseMigrationService.ReloadTablesRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.ReloadTablesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Reloads the target database table with the source data. You can only use this operation with a task in the RUNNING state, otherwise the service will throw an InvalidResourceStateFault exception.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.reloadTables({
    xAmzTarget: XAmzTargetReloadTables.AmazonDmSv20160101ReloadTables,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.ReloadTablesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .reloadTables({ xAmzTarget: XAmzTargetReloadTables.AmazonDmSv20160101ReloadTables })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetReloadTables](src/models/xamz-target-reload-tables.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.reloadTables(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.ReloadTablesError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.reloadTables(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.ReloadTablesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeTagsFromResource(request: AwsDatabaseMigrationService.RemoveTagsFromResourceRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.RemoveTagsFromResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes metadata tags from an DMS resource, including replication instance, endpoint, subnet group, and migration task. For more information, see Tag data type description.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.removeTagsFromResource({
    xAmzTarget: XAmzTargetRemoveTagsFromResource.AmazonDmSv20160101RemoveTagsFromResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.RemoveTagsFromResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .removeTagsFromResource({
    xAmzTarget: XAmzTargetRemoveTagsFromResource.AmazonDmSv20160101RemoveTagsFromResource,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRemoveTagsFromResource](src/models/xamz-target-remove-tags-from-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.removeTagsFromResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.RemoveTagsFromResourceError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.removeTagsFromResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.RemoveTagsFromResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>runFleetAdvisorLsaAnalysis(request: AwsDatabaseMigrationService.RunFleetAdvisorLsaAnalysisRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.RunFleetAdvisorLsaAnalysisError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor; resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support. Runs large-scale assessment (LSA) analysis on every Fleet Advisor collector in your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.runFleetAdvisorLsaAnalysis({
    xAmzTarget: XAmzTargetRunFleetAdvisorLsaAnalysis.AmazonDmSv20160101RunFleetAdvisorLsaAnalysis,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.RunFleetAdvisorLsaAnalysisError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .runFleetAdvisorLsaAnalysis({
    xAmzTarget: XAmzTargetRunFleetAdvisorLsaAnalysis.AmazonDmSv20160101RunFleetAdvisorLsaAnalysis,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRunFleetAdvisorLsaAnalysis](src/models/xamz-target-run-fleet-advisor-lsa-analysis.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.runFleetAdvisorLsaAnalysis(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.RunFleetAdvisorLsaAnalysisError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.runFleetAdvisorLsaAnalysis(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.RunFleetAdvisorLsaAnalysisError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startRecommendations(request: AwsDatabaseMigrationService.StartRecommendationsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.StartRecommendationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

End of support notice: On May 20, 2026, Amazon Web Services will end support for Amazon Web Services DMS Fleet Advisor;. After May 20, 2026, you will no longer be able to access the Amazon Web Services DMS Fleet Advisor; console or Amazon Web Services DMS Fleet Advisor; resources. For more information, see Amazon Web Services DMS Fleet Advisor end of support. Starts the analysis of your source database to provide recommendations of target engines. You can create recommendations for multiple source databases using BatchStartRecommendations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.startRecommendations({
    xAmzTarget: XAmzTargetStartRecommendations.AmazonDmSv20160101StartRecommendations,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.StartRecommendationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .startRecommendations({ xAmzTarget: XAmzTargetStartRecommendations.AmazonDmSv20160101StartRecommendations })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartRecommendations](src/models/xamz-target-start-recommendations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.startRecommendations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.StartRecommendationsError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.startRecommendations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.StartRecommendationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startReplicationTask(request: AwsDatabaseMigrationService.StartReplicationTaskRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.StartReplicationTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts the replication task. For more information about DMS tasks, see Working with Migration Tasks in the Database Migration Service User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.startReplicationTask({
    xAmzTarget: XAmzTargetStartReplicationTask.AmazonDmSv20160101StartReplicationTask,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.StartReplicationTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .startReplicationTask({ xAmzTarget: XAmzTargetStartReplicationTask.AmazonDmSv20160101StartReplicationTask })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartReplicationTask](src/models/xamz-target-start-replication-task.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.startReplicationTask(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.StartReplicationTaskError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.startReplicationTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.StartReplicationTaskError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startReplicationTaskAssessment(request: AwsDatabaseMigrationService.StartReplicationTaskAssessmentRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.StartReplicationTaskAssessmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts the replication task assessment for unsupported data types in the source database. You can only use this operation for a task if the following conditions are true: The task must be in the stopped state. The task must have successful connections to the source and target. If either of these conditions are not met, an InvalidResourceStateFault error will result. For information about DMS task assessments, see Creating a task assessment report in the Database Migration Service User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.startReplicationTaskAssessment({
    xAmzTarget: XAmzTargetStartReplicationTaskAssessment.AmazonDmSv20160101StartReplicationTaskAssessment,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.StartReplicationTaskAssessmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .startReplicationTaskAssessment({
    xAmzTarget: XAmzTargetStartReplicationTaskAssessment.AmazonDmSv20160101StartReplicationTaskAssessment,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartReplicationTaskAssessment](src/models/xamz-target-start-replication-task-assessment.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.startReplicationTaskAssessment(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.StartReplicationTaskAssessmentError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.startReplicationTaskAssessment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.StartReplicationTaskAssessmentError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startReplicationTaskAssessmentRun(request: AwsDatabaseMigrationService.StartReplicationTaskAssessmentRunRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.StartReplicationTaskAssessmentRunError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a new premigration assessment run for one or more individual assessments of a migration task. The assessments that you can specify depend on the source and target database engine and the migration type defined for the given task. To run this operation, your migration task must already be created. After you run this operation, you can review the status of each individual assessment. You can also run the migration task manually after the assessment run and its individual assessments complete.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.startReplicationTaskAssessmentRun({
    xAmzTarget:
      XAmzTargetStartReplicationTaskAssessmentRun.AmazonDmSv20160101StartReplicationTaskAssessmentRun,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.StartReplicationTaskAssessmentRunError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .startReplicationTaskAssessmentRun({
    xAmzTarget:
      XAmzTargetStartReplicationTaskAssessmentRun.AmazonDmSv20160101StartReplicationTaskAssessmentRun,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartReplicationTaskAssessmentRun](src/models/xamz-target-start-replication-task-assessment-run.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.startReplicationTaskAssessmentRun(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.StartReplicationTaskAssessmentRunError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.startReplicationTaskAssessmentRun(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.StartReplicationTaskAssessmentRunError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopReplicationTask(request: AwsDatabaseMigrationService.StopReplicationTaskRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.StopReplicationTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops the replication task.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.stopReplicationTask({
    xAmzTarget: XAmzTargetStopReplicationTask.AmazonDmSv20160101StopReplicationTask,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.StopReplicationTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .stopReplicationTask({ xAmzTarget: XAmzTargetStopReplicationTask.AmazonDmSv20160101StopReplicationTask })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStopReplicationTask](src/models/xamz-target-stop-replication-task.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.stopReplicationTask(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.StopReplicationTaskError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.stopReplicationTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.StopReplicationTaskError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>testConnection(request: AwsDatabaseMigrationService.TestConnectionRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.TestConnectionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Tests the connection between the replication instance and the endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.testConnection({
    xAmzTarget: XAmzTargetTestConnection.AmazonDmSv20160101TestConnection,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.TestConnectionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .testConnection({ xAmzTarget: XAmzTargetTestConnection.AmazonDmSv20160101TestConnection })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetTestConnection](src/models/xamz-target-test-connection.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.testConnection(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.TestConnectionError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.testConnection(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.TestConnectionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSubscriptionsToEventBridge(request: AwsDatabaseMigrationService.UpdateSubscriptionsToEventBridgeRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDatabaseMigrationService.UpdateSubscriptionsToEventBridgeError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Migrates 10 active and enabled Amazon SNS subscriptions at a time and converts them to corresponding Amazon EventBridge rules. By default, this operation migrates subscriptions only when all your replication instance versions are 3.4.5 or higher. If any replication instances are from versions earlier than 3.4.5, the operation raises an error and tells you to upgrade these instances to version 3.4.5 or higher. To enable migration regardless of version, set the Force option to true. However, if you don't upgrade instances earlier than version 3.4.5, some types of events might not be available when you use Amazon EventBridge. To call this operation, make sure that you have certain permissions added to your user account. For more information, see Migrating event subscriptions to Amazon EventBridge in the Amazon Web Services Database Migration Service User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDatabaseMigrationService.updateSubscriptionsToEventBridge({
    xAmzTarget: XAmzTargetUpdateSubscriptionsToEventBridge.AmazonDmSv20160101UpdateSubscriptionsToEventBridge,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDatabaseMigrationService.UpdateSubscriptionsToEventBridgeError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDatabaseMigrationService
  .updateSubscriptionsToEventBridge({
    xAmzTarget: XAmzTargetUpdateSubscriptionsToEventBridge.AmazonDmSv20160101UpdateSubscriptionsToEventBridge,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateSubscriptionsToEventBridge](src/models/xamz-target-update-subscriptions-to-event-bridge.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDatabaseMigrationService.updateSubscriptionsToEventBridge(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDatabaseMigrationService.UpdateSubscriptionsToEventBridgeError](src/resources/aws-database-migration-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDatabaseMigrationService.updateSubscriptionsToEventBridge(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDatabaseMigrationService.UpdateSubscriptionsToEventBridgeError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DataMigrationApi

> Source: [DataMigrationApi](src/resources/data-migration-api.ts)

<details>
<summary><code>createDataMigration(request: DataMigrationApi.CreateDataMigrationRequest, options?: RequestOptions): ApiPromise&lt;undefined, DataMigrationApi.CreateDataMigrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a data migration using the provided settings.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dataMigrationApi.createDataMigration({
    xAmzTarget: XAmzTargetAwsDatabaseMigrationServiceDataMigrationApi.AmazonDmSv20160101CreateDataMigration,
  });
} catch (err) {
  // TODO: Handle 'err' of type DataMigrationApi.CreateDataMigrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataMigrationApi
  .createDataMigration({
    xAmzTarget: XAmzTargetAwsDatabaseMigrationServiceDataMigrationApi.AmazonDmSv20160101CreateDataMigration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsDatabaseMigrationServiceDataMigrationApi](src/models/xamz-target-aws-database-migration-service-data-migration-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataMigrationApi.createDataMigration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DataMigrationApi.CreateDataMigrationError](src/resources/data-migration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataMigrationApi.createDataMigration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DataMigrationApi.CreateDataMigrationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDataMigration(request: DataMigrationApi.DeleteDataMigrationRequest, options?: RequestOptions): ApiPromise&lt;undefined, DataMigrationApi.DeleteDataMigrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified data migration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dataMigrationApi.deleteDataMigration({
    xAmzTarget: XAmzTargetDeleteDataMigration.AmazonDmSv20160101DeleteDataMigration,
  });
} catch (err) {
  // TODO: Handle 'err' of type DataMigrationApi.DeleteDataMigrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataMigrationApi
  .deleteDataMigration({ xAmzTarget: XAmzTargetDeleteDataMigration.AmazonDmSv20160101DeleteDataMigration })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteDataMigration](src/models/xamz-target-delete-data-migration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataMigrationApi.deleteDataMigration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DataMigrationApi.DeleteDataMigrationError](src/resources/data-migration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataMigrationApi.deleteDataMigration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DataMigrationApi.DeleteDataMigrationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDataMigrations(request: DataMigrationApi.DescribeDataMigrationsRequest, options?: RequestOptions): ApiPromise&lt;undefined, DataMigrationApi.DescribeDataMigrationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about data migrations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dataMigrationApi.describeDataMigrations({
    xAmzTarget: XAmzTargetDescribeDataMigrations.AmazonDmSv20160101DescribeDataMigrations,
  });
} catch (err) {
  // TODO: Handle 'err' of type DataMigrationApi.DescribeDataMigrationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataMigrationApi
  .describeDataMigrations({
    xAmzTarget: XAmzTargetDescribeDataMigrations.AmazonDmSv20160101DescribeDataMigrations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeDataMigrations](src/models/xamz-target-describe-data-migrations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataMigrationApi.describeDataMigrations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DataMigrationApi.DescribeDataMigrationsError](src/resources/data-migration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataMigrationApi.describeDataMigrations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DataMigrationApi.DescribeDataMigrationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyDataMigration(request: DataMigrationApi.ModifyDataMigrationRequest, options?: RequestOptions): ApiPromise&lt;undefined, DataMigrationApi.ModifyDataMigrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies an existing DMS data migration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dataMigrationApi.modifyDataMigration({
    xAmzTarget: XAmzTargetModifyDataMigration.AmazonDmSv20160101ModifyDataMigration,
  });
} catch (err) {
  // TODO: Handle 'err' of type DataMigrationApi.ModifyDataMigrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataMigrationApi
  .modifyDataMigration({ xAmzTarget: XAmzTargetModifyDataMigration.AmazonDmSv20160101ModifyDataMigration })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetModifyDataMigration](src/models/xamz-target-modify-data-migration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataMigrationApi.modifyDataMigration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DataMigrationApi.ModifyDataMigrationError](src/resources/data-migration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataMigrationApi.modifyDataMigration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DataMigrationApi.ModifyDataMigrationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startDataMigration(request: DataMigrationApi.StartDataMigrationRequest, options?: RequestOptions): ApiPromise&lt;undefined, DataMigrationApi.StartDataMigrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts the specified data migration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dataMigrationApi.startDataMigration({
    xAmzTarget: XAmzTargetStartDataMigration.AmazonDmSv20160101StartDataMigration,
  });
} catch (err) {
  // TODO: Handle 'err' of type DataMigrationApi.StartDataMigrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataMigrationApi
  .startDataMigration({ xAmzTarget: XAmzTargetStartDataMigration.AmazonDmSv20160101StartDataMigration })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartDataMigration](src/models/xamz-target-start-data-migration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataMigrationApi.startDataMigration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DataMigrationApi.StartDataMigrationError](src/resources/data-migration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataMigrationApi.startDataMigration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DataMigrationApi.StartDataMigrationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopDataMigration(request: DataMigrationApi.StopDataMigrationRequest, options?: RequestOptions): ApiPromise&lt;undefined, DataMigrationApi.StopDataMigrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops the specified data migration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dataMigrationApi.stopDataMigration({
    xAmzTarget: XAmzTargetStopDataMigration.AmazonDmSv20160101StopDataMigration,
  });
} catch (err) {
  // TODO: Handle 'err' of type DataMigrationApi.StopDataMigrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataMigrationApi
  .stopDataMigration({ xAmzTarget: XAmzTargetStopDataMigration.AmazonDmSv20160101StopDataMigration })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStopDataMigration](src/models/xamz-target-stop-data-migration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataMigrationApi.stopDataMigration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DataMigrationApi.StopDataMigrationError](src/resources/data-migration-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataMigrationApi.stopDataMigration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DataMigrationApi.StopDataMigrationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DataProviderApi

> Source: [DataProviderApi](src/resources/data-provider-api.ts)

<details>
<summary><code>createDataProvider(request: DataProviderApi.CreateDataProviderRequest, options?: RequestOptions): ApiPromise&lt;undefined, DataProviderApi.CreateDataProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a data provider using the provided settings. A data provider stores a data store type and location information about your database. Required permissions: dms:CreateDataProvider. For more information, see Actions, resources, and condition keys for Database Migration Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dataProviderApi.createDataProvider({
    xAmzTarget: XAmzTargetAwsDatabaseMigrationServiceDataProviderApi.AmazonDmSv20160101CreateDataProvider,
  });
} catch (err) {
  // TODO: Handle 'err' of type DataProviderApi.CreateDataProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataProviderApi
  .createDataProvider({
    xAmzTarget: XAmzTargetAwsDatabaseMigrationServiceDataProviderApi.AmazonDmSv20160101CreateDataProvider,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsDatabaseMigrationServiceDataProviderApi](src/models/xamz-target-aws-database-migration-service-data-provider-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataProviderApi.createDataProvider(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DataProviderApi.CreateDataProviderError](src/resources/data-provider-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataProviderApi.createDataProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DataProviderApi.CreateDataProviderError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDataProvider(request: DataProviderApi.DeleteDataProviderRequest, options?: RequestOptions): ApiPromise&lt;undefined, DataProviderApi.DeleteDataProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified data provider. Required permissions: dms:DeleteDataProvider. For more information, see Actions, resources, and condition keys for Database Migration Service. All migration projects associated with the data provider must be deleted or modified before you can delete the data provider.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dataProviderApi.deleteDataProvider({
    xAmzTarget: XAmzTargetDeleteDataProvider.AmazonDmSv20160101DeleteDataProvider,
  });
} catch (err) {
  // TODO: Handle 'err' of type DataProviderApi.DeleteDataProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataProviderApi
  .deleteDataProvider({ xAmzTarget: XAmzTargetDeleteDataProvider.AmazonDmSv20160101DeleteDataProvider })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteDataProvider](src/models/xamz-target-delete-data-provider.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataProviderApi.deleteDataProvider(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DataProviderApi.DeleteDataProviderError](src/resources/data-provider-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataProviderApi.deleteDataProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DataProviderApi.DeleteDataProviderError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDataProviders(request: DataProviderApi.DescribeDataProvidersRequest, options?: RequestOptions): ApiPromise&lt;undefined, DataProviderApi.DescribeDataProvidersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a paginated list of data providers for your account in the current region. Required permissions: dms:ListDataProviders. For more information, see Actions, resources, and condition keys for Database Migration Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dataProviderApi.describeDataProviders({
    xAmzTarget: XAmzTargetDescribeDataProviders.AmazonDmSv20160101DescribeDataProviders,
  });
} catch (err) {
  // TODO: Handle 'err' of type DataProviderApi.DescribeDataProvidersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataProviderApi
  .describeDataProviders({
    xAmzTarget: XAmzTargetDescribeDataProviders.AmazonDmSv20160101DescribeDataProviders,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeDataProviders](src/models/xamz-target-describe-data-providers.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataProviderApi.describeDataProviders(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DataProviderApi.DescribeDataProvidersError](src/resources/data-provider-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataProviderApi.describeDataProviders(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DataProviderApi.DescribeDataProvidersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyDataProvider(request: DataProviderApi.ModifyDataProviderRequest, options?: RequestOptions): ApiPromise&lt;undefined, DataProviderApi.ModifyDataProviderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the specified data provider using the provided settings. Required permissions: dms:UpdateDataProvider. For more information, see Actions, resources, and condition keys for Database Migration Service. You must remove the data provider from all migration projects before you can modify it.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.dataProviderApi.modifyDataProvider({
    xAmzTarget: XAmzTargetModifyDataProvider.AmazonDmSv20160101ModifyDataProvider,
  });
} catch (err) {
  // TODO: Handle 'err' of type DataProviderApi.ModifyDataProviderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataProviderApi
  .modifyDataProvider({ xAmzTarget: XAmzTargetModifyDataProvider.AmazonDmSv20160101ModifyDataProvider })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetModifyDataProvider](src/models/xamz-target-modify-data-provider.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataProviderApi.modifyDataProvider(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DataProviderApi.ModifyDataProviderError](src/resources/data-provider-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataProviderApi.modifyDataProvider(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DataProviderApi.ModifyDataProviderError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Endpoints

> Source: [Endpoints](src/resources/endpoints.ts)

<details>
<summary><code>createEndpoint2(request: Endpoints.CreateEndpoint2Request, options?: RequestOptions): ApiPromise&lt;undefined, Endpoints.CreateEndpoint2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an endpoint using the provided settings. For a MySQL source or target endpoint, don't explicitly specify the database using the DatabaseName request parameter on the CreateEndpoint API call. Specifying DatabaseName when you create a MySQL endpoint replicates all the task tables to this single database. For MySQL endpoints, you specify the database only when you specify the schema in the table-mapping rules of the DMS task.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.endpoints.createEndpoint2({
    xAmzTarget: XAmzTargetCreateEndpoint.AmazonDmSv20160101CreateEndpoint,
  });
} catch (err) {
  // TODO: Handle 'err' of type Endpoints.CreateEndpoint2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.endpoints
  .createEndpoint2({ xAmzTarget: XAmzTargetCreateEndpoint.AmazonDmSv20160101CreateEndpoint })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateEndpoint](src/models/xamz-target-create-endpoint.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.endpoints.createEndpoint2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Endpoints.CreateEndpoint2Error](src/resources/endpoints.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.endpoints.createEndpoint2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Endpoints.CreateEndpoint2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteEndpoint2(request: Endpoints.DeleteEndpoint2Request, options?: RequestOptions): ApiPromise&lt;undefined, Endpoints.DeleteEndpoint2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified endpoint. All tasks associated with the endpoint must be deleted before you can delete the endpoint.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.endpoints.deleteEndpoint2({
    xAmzTarget: XAmzTargetDeleteEndpoint.AmazonDmSv20160101DeleteEndpoint,
  });
} catch (err) {
  // TODO: Handle 'err' of type Endpoints.DeleteEndpoint2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.endpoints
  .deleteEndpoint2({ xAmzTarget: XAmzTargetDeleteEndpoint.AmazonDmSv20160101DeleteEndpoint })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteEndpoint](src/models/xamz-target-delete-endpoint.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.endpoints.deleteEndpoint2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Endpoints.DeleteEndpoint2Error](src/resources/endpoints.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.endpoints.deleteEndpoint2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Endpoints.DeleteEndpoint2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeEndpoints2(request: Endpoints.DescribeEndpoints2Request, options?: RequestOptions): ApiPromise&lt;undefined, Endpoints.DescribeEndpoints2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the endpoints for your account in the current region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.endpoints.describeEndpoints2({
    xAmzTarget: XAmzTargetDescribeEndpoints.AmazonDmSv20160101DescribeEndpoints,
  });
} catch (err) {
  // TODO: Handle 'err' of type Endpoints.DescribeEndpoints2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.endpoints
  .describeEndpoints2({ xAmzTarget: XAmzTargetDescribeEndpoints.AmazonDmSv20160101DescribeEndpoints })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeEndpoints](src/models/xamz-target-describe-endpoints.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.endpoints.describeEndpoints2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Endpoints.DescribeEndpoints2Error](src/resources/endpoints.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.endpoints.describeEndpoints2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Endpoints.DescribeEndpoints2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyEndpoint2(request: Endpoints.ModifyEndpoint2Request, options?: RequestOptions): ApiPromise&lt;undefined, Endpoints.ModifyEndpoint2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the specified endpoint. For a MySQL source or target endpoint, don't explicitly specify the database using the DatabaseName request parameter on the ModifyEndpoint API call. Specifying DatabaseName when you modify a MySQL endpoint replicates all the task tables to this single database. For MySQL endpoints, you specify the database only when you specify the schema in the table-mapping rules of the DMS task.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.endpoints.modifyEndpoint2({
    xAmzTarget: XAmzTargetModifyEndpoint.AmazonDmSv20160101ModifyEndpoint,
  });
} catch (err) {
  // TODO: Handle 'err' of type Endpoints.ModifyEndpoint2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.endpoints
  .modifyEndpoint2({ xAmzTarget: XAmzTargetModifyEndpoint.AmazonDmSv20160101ModifyEndpoint })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetModifyEndpoint](src/models/xamz-target-modify-endpoint.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.endpoints.modifyEndpoint2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Endpoints.ModifyEndpoint2Error](src/resources/endpoints.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.endpoints.modifyEndpoint2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Endpoints.ModifyEndpoint2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## InstanceProfileApi

> Source: [InstanceProfileApi](src/resources/instance-profile-api.ts)

<details>
<summary><code>createInstanceProfile(request: InstanceProfileApi.CreateInstanceProfileRequest, options?: RequestOptions): ApiPromise&lt;undefined, InstanceProfileApi.CreateInstanceProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates the instance profile using the specified parameters. Required permissions: dms:CreateInstanceProfile. For more information, see Actions, resources, and condition keys for Database Migration Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instanceProfileApi.createInstanceProfile({
    xAmzTarget:
      XAmzTargetAwsDatabaseMigrationServiceInstanceProfileApi.AmazonDmSv20160101CreateInstanceProfile,
  });
} catch (err) {
  // TODO: Handle 'err' of type InstanceProfileApi.CreateInstanceProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instanceProfileApi
  .createInstanceProfile({
    xAmzTarget:
      XAmzTargetAwsDatabaseMigrationServiceInstanceProfileApi.AmazonDmSv20160101CreateInstanceProfile,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsDatabaseMigrationServiceInstanceProfileApi](src/models/xamz-target-aws-database-migration-service-instance-profile-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instanceProfileApi.createInstanceProfile(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[InstanceProfileApi.CreateInstanceProfileError](src/resources/instance-profile-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instanceProfileApi.createInstanceProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, InstanceProfileApi.CreateInstanceProfileError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteInstanceProfile(request: InstanceProfileApi.DeleteInstanceProfileRequest, options?: RequestOptions): ApiPromise&lt;undefined, InstanceProfileApi.DeleteInstanceProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified instance profile. Required permissions: dms:DeleteInstanceProfile. For more information, see Actions, resources, and condition keys for Database Migration Service. All migration projects associated with the instance profile must be deleted or modified before you can delete the instance profile.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instanceProfileApi.deleteInstanceProfile({
    xAmzTarget: XAmzTargetDeleteInstanceProfile.AmazonDmSv20160101DeleteInstanceProfile,
  });
} catch (err) {
  // TODO: Handle 'err' of type InstanceProfileApi.DeleteInstanceProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instanceProfileApi
  .deleteInstanceProfile({
    xAmzTarget: XAmzTargetDeleteInstanceProfile.AmazonDmSv20160101DeleteInstanceProfile,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteInstanceProfile](src/models/xamz-target-delete-instance-profile.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instanceProfileApi.deleteInstanceProfile(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[InstanceProfileApi.DeleteInstanceProfileError](src/resources/instance-profile-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instanceProfileApi.deleteInstanceProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, InstanceProfileApi.DeleteInstanceProfileError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeInstanceProfiles(request: InstanceProfileApi.DescribeInstanceProfilesRequest, options?: RequestOptions): ApiPromise&lt;undefined, InstanceProfileApi.DescribeInstanceProfilesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a paginated list of instance profiles for your account in the current region. Required permissions: dms:ListInstanceProfiles. For more information, see Actions, resources, and condition keys for Database Migration Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instanceProfileApi.describeInstanceProfiles({
    xAmzTarget: XAmzTargetDescribeInstanceProfiles.AmazonDmSv20160101DescribeInstanceProfiles,
  });
} catch (err) {
  // TODO: Handle 'err' of type InstanceProfileApi.DescribeInstanceProfilesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instanceProfileApi
  .describeInstanceProfiles({
    xAmzTarget: XAmzTargetDescribeInstanceProfiles.AmazonDmSv20160101DescribeInstanceProfiles,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeInstanceProfiles](src/models/xamz-target-describe-instance-profiles.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instanceProfileApi.describeInstanceProfiles(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[InstanceProfileApi.DescribeInstanceProfilesError](src/resources/instance-profile-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instanceProfileApi.describeInstanceProfiles(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, InstanceProfileApi.DescribeInstanceProfilesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyInstanceProfile(request: InstanceProfileApi.ModifyInstanceProfileRequest, options?: RequestOptions): ApiPromise&lt;undefined, InstanceProfileApi.ModifyInstanceProfileError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the specified instance profile using the provided parameters. Required permissions: dms:UpdateInstanceProfile. For more information, see Actions, resources, and condition keys for Database Migration Service. All migration projects associated with the instance profile must be deleted or modified before you can modify the instance profile.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.instanceProfileApi.modifyInstanceProfile({
    xAmzTarget: XAmzTargetModifyInstanceProfile.AmazonDmSv20160101ModifyInstanceProfile,
  });
} catch (err) {
  // TODO: Handle 'err' of type InstanceProfileApi.ModifyInstanceProfileError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.instanceProfileApi
  .modifyInstanceProfile({
    xAmzTarget: XAmzTargetModifyInstanceProfile.AmazonDmSv20160101ModifyInstanceProfile,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetModifyInstanceProfile](src/models/xamz-target-modify-instance-profile.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.instanceProfileApi.modifyInstanceProfile(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[InstanceProfileApi.ModifyInstanceProfileError](src/resources/instance-profile-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.instanceProfileApi.modifyInstanceProfile(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, InstanceProfileApi.ModifyInstanceProfileError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## MetadataModelAssessment

> Source: [MetadataModelAssessment](src/resources/metadata-model-assessment.ts)

<details>
<summary><code>describeMetadataModelAssessments(request: MetadataModelAssessment.DescribeMetadataModelAssessmentsRequest, options?: RequestOptions): ApiPromise&lt;undefined, MetadataModelAssessment.DescribeMetadataModelAssessmentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a paginated list of metadata model assessment requests for a migration project, initiated by StartMetadataModelAssessment. Required permissions: dms:ListMetadataModelAssessments. For more information, see Actions, resources, and condition keys for Database Migration Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.metadataModelAssessment.describeMetadataModelAssessments({
    xAmzTarget:
      XAmzTargetAwsDatabaseMigrationServiceMetadataModelAssessmentApi.AmazonDmSv20160101DescribeMetadataModelAssessments,
  });
} catch (err) {
  // TODO: Handle 'err' of type MetadataModelAssessment.DescribeMetadataModelAssessmentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.metadataModelAssessment
  .describeMetadataModelAssessments({
    xAmzTarget:
      XAmzTargetAwsDatabaseMigrationServiceMetadataModelAssessmentApi.AmazonDmSv20160101DescribeMetadataModelAssessments,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsDatabaseMigrationServiceMetadataModelAssessmentApi](src/models/xamz-target-aws-database-migration-service-metadata-model-assessment-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.metadataModelAssessment.describeMetadataModelAssessments(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[MetadataModelAssessment.DescribeMetadataModelAssessmentsError](src/resources/metadata-model-assessment.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.metadataModelAssessment.describeMetadataModelAssessments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, MetadataModelAssessment.DescribeMetadataModelAssessmentsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>exportMetadataModelAssessment(request: MetadataModelAssessment.ExportMetadataModelAssessmentRequest, options?: RequestOptions): ApiPromise&lt;undefined, MetadataModelAssessment.ExportMetadataModelAssessmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Saves a copy of a database migration assessment report to your Amazon S3 bucket. DMS can save your assessment report as a comma-separated value (CSV) or a PDF file. Required permissions: dms:ExportMetadataModelAssessment. For more information, see Actions, resources, and condition keys for Database Migration Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.metadataModelAssessment.exportMetadataModelAssessment({
    xAmzTarget: XAmzTargetExportMetadataModelAssessment.AmazonDmSv20160101ExportMetadataModelAssessment,
  });
} catch (err) {
  // TODO: Handle 'err' of type MetadataModelAssessment.ExportMetadataModelAssessmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.metadataModelAssessment
  .exportMetadataModelAssessment({
    xAmzTarget: XAmzTargetExportMetadataModelAssessment.AmazonDmSv20160101ExportMetadataModelAssessment,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetExportMetadataModelAssessment](src/models/xamz-target-export-metadata-model-assessment.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.metadataModelAssessment.exportMetadataModelAssessment(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[MetadataModelAssessment.ExportMetadataModelAssessmentError](src/resources/metadata-model-assessment.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.metadataModelAssessment.exportMetadataModelAssessment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, MetadataModelAssessment.ExportMetadataModelAssessmentError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startMetadataModelAssessment(request: MetadataModelAssessment.StartMetadataModelAssessmentRequest, options?: RequestOptions): ApiPromise&lt;undefined, MetadataModelAssessment.StartMetadataModelAssessmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Queues an assessment of the selected source metadata models (database objects such as tables, views, and procedures) to evaluate conversion complexity to the target database format. If other requests created by Start* operations are already in the migration project's queue, the assessment begins after they complete. The assessment request loads metadata models that are not yet in the metadata tree, but does not reload metadata models that are already present. If your source database has changed since the metadata was loaded, refresh the affected metadata models with StartMetadataModelImport before calling this operation. To check the status of the assessment request, call DescribeMetadataModelAssessments using the returned RequestIdentifier as a filter. To export the conversion assessment report after the request completes successfully, call ExportMetadataModelAssessment. Required permissions: dms:StartMetadataModelAssessment. For more information, see Actions, resources, and condition keys for Database Migration Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.metadataModelAssessment.startMetadataModelAssessment({
    xAmzTarget: XAmzTargetStartMetadataModelAssessment.AmazonDmSv20160101StartMetadataModelAssessment,
  });
} catch (err) {
  // TODO: Handle 'err' of type MetadataModelAssessment.StartMetadataModelAssessmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.metadataModelAssessment
  .startMetadataModelAssessment({
    xAmzTarget: XAmzTargetStartMetadataModelAssessment.AmazonDmSv20160101StartMetadataModelAssessment,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartMetadataModelAssessment](src/models/xamz-target-start-metadata-model-assessment.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.metadataModelAssessment.startMetadataModelAssessment(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[MetadataModelAssessment.StartMetadataModelAssessmentError](src/resources/metadata-model-assessment.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.metadataModelAssessment.startMetadataModelAssessment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, MetadataModelAssessment.StartMetadataModelAssessmentError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## MetadataModelConversion

> Source: [MetadataModelConversion](src/resources/metadata-model-conversion.ts)

<details>
<summary><code>cancelMetadataModelConversion(request: MetadataModelConversion.CancelMetadataModelConversionRequest, options?: RequestOptions): ApiPromise&lt;undefined, MetadataModelConversion.CancelMetadataModelConversionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels a single metadata model conversion operation that was started with StartMetadataModelConversion. Required permissions: dms:CancelMetadataModelConversion. For more information, see Actions, resources, and condition keys for Database Migration Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.metadataModelConversion.cancelMetadataModelConversion({
    xAmzTarget:
      XAmzTargetAwsDatabaseMigrationServiceMetadataModelConversionApi.AmazonDmSv20160101CancelMetadataModelConversion,
  });
} catch (err) {
  // TODO: Handle 'err' of type MetadataModelConversion.CancelMetadataModelConversionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.metadataModelConversion
  .cancelMetadataModelConversion({
    xAmzTarget:
      XAmzTargetAwsDatabaseMigrationServiceMetadataModelConversionApi.AmazonDmSv20160101CancelMetadataModelConversion,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsDatabaseMigrationServiceMetadataModelConversionApi](src/models/xamz-target-aws-database-migration-service-metadata-model-conversion-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.metadataModelConversion.cancelMetadataModelConversion(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[MetadataModelConversion.CancelMetadataModelConversionError](src/resources/metadata-model-conversion.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.metadataModelConversion.cancelMetadataModelConversion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, MetadataModelConversion.CancelMetadataModelConversionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeMetadataModelConversions(request: MetadataModelConversion.DescribeMetadataModelConversionsRequest, options?: RequestOptions): ApiPromise&lt;undefined, MetadataModelConversion.DescribeMetadataModelConversionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a paginated list of metadata model conversion requests for a migration project, initiated by StartMetadataModelConversion. To cancel a queued or in-progress request, call CancelMetadataModelConversion. Required permissions: dms:ListMetadataModelConversions. For more information, see Actions, resources, and condition keys for Database Migration Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.metadataModelConversion.describeMetadataModelConversions({
    xAmzTarget: XAmzTargetDescribeMetadataModelConversions.AmazonDmSv20160101DescribeMetadataModelConversions,
  });
} catch (err) {
  // TODO: Handle 'err' of type MetadataModelConversion.DescribeMetadataModelConversionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.metadataModelConversion
  .describeMetadataModelConversions({
    xAmzTarget: XAmzTargetDescribeMetadataModelConversions.AmazonDmSv20160101DescribeMetadataModelConversions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeMetadataModelConversions](src/models/xamz-target-describe-metadata-model-conversions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.metadataModelConversion.describeMetadataModelConversions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[MetadataModelConversion.DescribeMetadataModelConversionsError](src/resources/metadata-model-conversion.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.metadataModelConversion.describeMetadataModelConversions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, MetadataModelConversion.DescribeMetadataModelConversionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startMetadataModelConversion(request: MetadataModelConversion.StartMetadataModelConversionRequest, options?: RequestOptions): ApiPromise&lt;undefined, MetadataModelConversion.StartMetadataModelConversionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Queues a conversion of the selected source metadata models (database objects such as tables, views, and procedures) to the target database format. If other requests created by Start* operations are already in the migration project's queue, the conversion begins after they complete. The conversion request loads metadata models that are not yet in the metadata tree, but does not reload metadata models that are already present. If your source database has changed since the metadata was loaded, refresh the affected metadata models with StartMetadataModelImport before calling this operation. If converted objects already exist in the target metadata tree, the conversion overwrites them, including any manual edits. To check the status of the conversion request, call DescribeMetadataModelConversions using the returned RequestIdentifier as a filter. To cancel a queued or in-progress request, call CancelMetadataModelConversion with the returned RequestIdentifier. After the conversion completes successfully: To export a post-conversion assessment report, call ExportMetadataModelAssessment. To retrieve converted code, use any of the following options: DescribeMetadataModel and DescribeMetadata

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.metadataModelConversion.startMetadataModelConversion({
    xAmzTarget: XAmzTargetStartMetadataModelConversion.AmazonDmSv20160101StartMetadataModelConversion,
  });
} catch (err) {
  // TODO: Handle 'err' of type MetadataModelConversion.StartMetadataModelConversionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.metadataModelConversion
  .startMetadataModelConversion({
    xAmzTarget: XAmzTargetStartMetadataModelConversion.AmazonDmSv20160101StartMetadataModelConversion,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartMetadataModelConversion](src/models/xamz-target-start-metadata-model-conversion.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.metadataModelConversion.startMetadataModelConversion(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[MetadataModelConversion.StartMetadataModelConversionError](src/resources/metadata-model-conversion.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.metadataModelConversion.startMetadataModelConversion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, MetadataModelConversion.StartMetadataModelConversionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## MetadataModelCreation

> Source: [MetadataModelCreation](src/resources/metadata-model-creation.ts)

<details>
<summary><code>cancelMetadataModelCreation(request: MetadataModelCreation.CancelMetadataModelCreationRequest, options?: RequestOptions): ApiPromise&lt;undefined, MetadataModelCreation.CancelMetadataModelCreationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels a single metadata model creation operation that was started with StartMetadataModelCreation. Required permissions: dms:CancelMetadataModelCreation. For more information, see Actions, resources, and condition keys for Database Migration Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.metadataModelCreation.cancelMetadataModelCreation({
    xAmzTarget:
      XAmzTargetAwsDatabaseMigrationServiceMetadataModelCreationApi.AmazonDmSv20160101CancelMetadataModelCreation,
  });
} catch (err) {
  // TODO: Handle 'err' of type MetadataModelCreation.CancelMetadataModelCreationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.metadataModelCreation
  .cancelMetadataModelCreation({
    xAmzTarget:
      XAmzTargetAwsDatabaseMigrationServiceMetadataModelCreationApi.AmazonDmSv20160101CancelMetadataModelCreation,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsDatabaseMigrationServiceMetadataModelCreationApi](src/models/xamz-target-aws-database-migration-service-metadata-model-creation-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.metadataModelCreation.cancelMetadataModelCreation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[MetadataModelCreation.CancelMetadataModelCreationError](src/resources/metadata-model-creation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.metadataModelCreation.cancelMetadataModelCreation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, MetadataModelCreation.CancelMetadataModelCreationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeMetadataModelCreations(request: MetadataModelCreation.DescribeMetadataModelCreationsRequest, options?: RequestOptions): ApiPromise&lt;undefined, MetadataModelCreation.DescribeMetadataModelCreationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a paginated list of metadata model creation requests for a migration project, initiated by StartMetadataModelCreation. To cancel a queued or in-progress request, call CancelMetadataModelCreation. Required permissions: dms:DescribeMetadataModelCreations. For more information, see Actions, resources, and condition keys for Database Migration Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.metadataModelCreation.describeMetadataModelCreations({
    xAmzTarget: XAmzTargetDescribeMetadataModelCreations.AmazonDmSv20160101DescribeMetadataModelCreations,
  });
} catch (err) {
  // TODO: Handle 'err' of type MetadataModelCreation.DescribeMetadataModelCreationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.metadataModelCreation
  .describeMetadataModelCreations({
    xAmzTarget: XAmzTargetDescribeMetadataModelCreations.AmazonDmSv20160101DescribeMetadataModelCreations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeMetadataModelCreations](src/models/xamz-target-describe-metadata-model-creations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.metadataModelCreation.describeMetadataModelCreations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[MetadataModelCreation.DescribeMetadataModelCreationsError](src/resources/metadata-model-creation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.metadataModelCreation.describeMetadataModelCreations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, MetadataModelCreation.DescribeMetadataModelCreationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startMetadataModelCreation(request: MetadataModelCreation.StartMetadataModelCreationRequest, options?: RequestOptions): ApiPromise&lt;undefined, MetadataModelCreation.StartMetadataModelCreationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Queues the creation of a metadata model in the source metadata tree. If other requests created by Start* operations are already in the migration project's queue, the creation begins after they complete. This operation supports only Microsoft SQL Server to Aurora PostgreSQL and Microsoft SQL Server to Amazon RDS for PostgreSQL conversion paths. To check the status of the creation request, call DescribeMetadataModelCreations using the returned RequestIdentifier as a filter. To cancel a queued or in-progress request, call CancelMetadataModelCreation with the returned RequestIdentifier. Calling StartMetadataModelImport with Refresh deletes metadata models created by this operation. After the creation completes successfully: To evaluate conversion complexity, call StartMetadataModelAssessment. To convert to the target database format, call StartMetadataModelConversion. Required permissions: dms:StartMetadataModelCreation. For more information, see Actions, resources, and condition keys for Database Migration Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.metadataModelCreation.startMetadataModelCreation({
    xAmzTarget: XAmzTargetStartMetadataModelCreation.AmazonDmSv20160101StartMetadataModelCreation,
  });
} catch (err) {
  // TODO: Handle 'err' of type MetadataModelCreation.StartMetadataModelCreationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.metadataModelCreation
  .startMetadataModelCreation({
    xAmzTarget: XAmzTargetStartMetadataModelCreation.AmazonDmSv20160101StartMetadataModelCreation,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartMetadataModelCreation](src/models/xamz-target-start-metadata-model-creation.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.metadataModelCreation.startMetadataModelCreation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[MetadataModelCreation.StartMetadataModelCreationError](src/resources/metadata-model-creation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.metadataModelCreation.startMetadataModelCreation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, MetadataModelCreation.StartMetadataModelCreationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## MigrationProjectApi

> Source: [MigrationProjectApi](src/resources/migration-project-api.ts)

<details>
<summary><code>createMigrationProject(request: MigrationProjectApi.CreateMigrationProjectRequest, options?: RequestOptions): ApiPromise&lt;undefined, MigrationProjectApi.CreateMigrationProjectError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates the migration project using the specified parameters. You can run this action only after you create an instance profile and data providers using CreateInstanceProfile and CreateDataProvider. Required permissions: dms:CreateMigrationProject. For more information, see Actions, resources, and condition keys for Database Migration Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.migrationProjectApi.createMigrationProject({
    xAmzTarget:
      XAmzTargetAwsDatabaseMigrationServiceMigrationProjectApi.AmazonDmSv20160101CreateMigrationProject,
  });
} catch (err) {
  // TODO: Handle 'err' of type MigrationProjectApi.CreateMigrationProjectError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.migrationProjectApi
  .createMigrationProject({
    xAmzTarget:
      XAmzTargetAwsDatabaseMigrationServiceMigrationProjectApi.AmazonDmSv20160101CreateMigrationProject,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsDatabaseMigrationServiceMigrationProjectApi](src/models/xamz-target-aws-database-migration-service-migration-project-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.migrationProjectApi.createMigrationProject(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[MigrationProjectApi.CreateMigrationProjectError](src/resources/migration-project-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.migrationProjectApi.createMigrationProject(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, MigrationProjectApi.CreateMigrationProjectError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteMigrationProject(request: MigrationProjectApi.DeleteMigrationProjectRequest, options?: RequestOptions): ApiPromise&lt;undefined, MigrationProjectApi.DeleteMigrationProjectError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified migration project. Required permissions: dms:DeleteMigrationProject. For more information, see Actions, resources, and condition keys for Database Migration Service. The migration project must be closed before you can delete it.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.migrationProjectApi.deleteMigrationProject({
    xAmzTarget: XAmzTargetDeleteMigrationProject.AmazonDmSv20160101DeleteMigrationProject,
  });
} catch (err) {
  // TODO: Handle 'err' of type MigrationProjectApi.DeleteMigrationProjectError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.migrationProjectApi
  .deleteMigrationProject({
    xAmzTarget: XAmzTargetDeleteMigrationProject.AmazonDmSv20160101DeleteMigrationProject,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteMigrationProject](src/models/xamz-target-delete-migration-project.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.migrationProjectApi.deleteMigrationProject(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[MigrationProjectApi.DeleteMigrationProjectError](src/resources/migration-project-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.migrationProjectApi.deleteMigrationProject(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, MigrationProjectApi.DeleteMigrationProjectError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeMigrationProjects(request: MigrationProjectApi.DescribeMigrationProjectsRequest, options?: RequestOptions): ApiPromise&lt;undefined, MigrationProjectApi.DescribeMigrationProjectsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a paginated list of migration projects for your account in the current region. Required permissions: dms:ListMigrationProjects. For more information, see Actions, resources, and condition keys for Database Migration Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.migrationProjectApi.describeMigrationProjects({
    xAmzTarget: XAmzTargetDescribeMigrationProjects.AmazonDmSv20160101DescribeMigrationProjects,
  });
} catch (err) {
  // TODO: Handle 'err' of type MigrationProjectApi.DescribeMigrationProjectsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.migrationProjectApi
  .describeMigrationProjects({
    xAmzTarget: XAmzTargetDescribeMigrationProjects.AmazonDmSv20160101DescribeMigrationProjects,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeMigrationProjects](src/models/xamz-target-describe-migration-projects.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.migrationProjectApi.describeMigrationProjects(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[MigrationProjectApi.DescribeMigrationProjectsError](src/resources/migration-project-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.migrationProjectApi.describeMigrationProjects(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, MigrationProjectApi.DescribeMigrationProjectsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyMigrationProject(request: MigrationProjectApi.ModifyMigrationProjectRequest, options?: RequestOptions): ApiPromise&lt;undefined, MigrationProjectApi.ModifyMigrationProjectError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the specified migration project using the provided parameters. Required permissions: dms:UpdateMigrationProject. For more information, see Actions, resources, and condition keys for Database Migration Service. The migration project must be closed before you can modify it.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.migrationProjectApi.modifyMigrationProject({
    xAmzTarget: XAmzTargetModifyMigrationProject.AmazonDmSv20160101ModifyMigrationProject,
  });
} catch (err) {
  // TODO: Handle 'err' of type MigrationProjectApi.ModifyMigrationProjectError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.migrationProjectApi
  .modifyMigrationProject({
    xAmzTarget: XAmzTargetModifyMigrationProject.AmazonDmSv20160101ModifyMigrationProject,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetModifyMigrationProject](src/models/xamz-target-modify-migration-project.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.migrationProjectApi.modifyMigrationProject(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[MigrationProjectApi.ModifyMigrationProjectError](src/resources/migration-project-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.migrationProjectApi.modifyMigrationProject(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, MigrationProjectApi.ModifyMigrationProjectError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>describeConversionConfiguration(request: Operations.DescribeConversionConfigurationRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeConversionConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns configuration parameters for a schema conversion project. Required permissions: dms:DescribeConversionConfiguration. For more information, see Actions, resources, and condition keys for Database Migration Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeConversionConfiguration({
    xAmzTarget: XAmzTargetDescribeConversionConfiguration.AmazonDmSv20160101DescribeConversionConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeConversionConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeConversionConfiguration({
    xAmzTarget: XAmzTargetDescribeConversionConfiguration.AmazonDmSv20160101DescribeConversionConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeConversionConfiguration](src/models/xamz-target-describe-conversion-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeConversionConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeConversionConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeConversionConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeConversionConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeEngineVersions(request: Operations.DescribeEngineVersionsRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about the replication instance versions used in the project.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeEngineVersions({
    xAmzTarget: XAmzTargetDescribeEngineVersions.AmazonDmSv20160101DescribeEngineVersions,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeEngineVersions({
    xAmzTarget: XAmzTargetDescribeEngineVersions.AmazonDmSv20160101DescribeEngineVersions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeEngineVersions](src/models/xamz-target-describe-engine-versions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeEngineVersions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.operations.describeEngineVersions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeExtensionPackAssociations(request: Operations.DescribeExtensionPackAssociationsRequest, options?: RequestOptions): ApiPromise&lt;undefined, ApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a paginated list of extension pack installation requests for a migration project, initiated by StartExtensionPackAssociation. Required permissions: dms:ListExtensionPacks. For more information, see Actions, resources, and condition keys for Database Migration Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeExtensionPackAssociations({
    xAmzTarget:
      XAmzTargetDescribeExtensionPackAssociations.AmazonDmSv20160101DescribeExtensionPackAssociations,
  });
} catch (err) {
  // TODO: Handle 'err' of type ApiError, where 'err.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeExtensionPackAssociations({
    xAmzTarget:
      XAmzTargetDescribeExtensionPackAssociations.AmazonDmSv20160101DescribeExtensionPackAssociations,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', where 'result.payload' is always the Undeclared arm
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeExtensionPackAssociations](src/models/xamz-target-describe-extension-pack-associations.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeExtensionPackAssociations(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ApiError](src/core/api-error.ts)</code>, with `err.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm

**As ApiResult**: `await client.operations.describeExtensionPackAssociations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` always the <code>[Undeclared](src/core/api-error.ts)</code> arm, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeMetadataModel(request: Operations.DescribeMetadataModelRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeMetadataModelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets detailed information about the specified metadata model, including its definition and corresponding converted objects in the target database if applicable. Required permissions: dms:DescribeMetadataModel. For more information, see Actions, resources, and condition keys for Database Migration Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeMetadataModel({
    xAmzTarget: XAmzTargetDescribeMetadataModel.AmazonDmSv20160101DescribeMetadataModel,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeMetadataModelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeMetadataModel({
    xAmzTarget: XAmzTargetDescribeMetadataModel.AmazonDmSv20160101DescribeMetadataModel,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeMetadataModel](src/models/xamz-target-describe-metadata-model.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeMetadataModel(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeMetadataModelError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeMetadataModel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeMetadataModelError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeMetadataModelChildren(request: Operations.DescribeMetadataModelChildrenRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeMetadataModelChildrenError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets a list of child metadata models for the specified metadata model in the database hierarchy. Required permissions: dms:DescribeMetadataModelChildren. For more information, see Actions, resources, and condition keys for Database Migration Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeMetadataModelChildren({
    xAmzTarget: XAmzTargetDescribeMetadataModelChildren.AmazonDmSv20160101DescribeMetadataModelChildren,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeMetadataModelChildrenError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeMetadataModelChildren({
    xAmzTarget: XAmzTargetDescribeMetadataModelChildren.AmazonDmSv20160101DescribeMetadataModelChildren,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeMetadataModelChildren](src/models/xamz-target-describe-metadata-model-children.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeMetadataModelChildren(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeMetadataModelChildrenError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeMetadataModelChildren(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeMetadataModelChildrenError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeMetadataModelExportsAsScript(request: Operations.DescribeMetadataModelExportsAsScriptRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeMetadataModelExportsAsScriptError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a paginated list of metadata model export requests for a migration project, initiated by StartMetadataModelExportAsScript. Required permissions: dms:ListMetadataModelExports. For more information, see Actions, resources, and condition keys for Database Migration Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeMetadataModelExportsAsScript({
    xAmzTarget:
      XAmzTargetDescribeMetadataModelExportsAsScript.AmazonDmSv20160101DescribeMetadataModelExportsAsScript,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeMetadataModelExportsAsScriptError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeMetadataModelExportsAsScript({
    xAmzTarget:
      XAmzTargetDescribeMetadataModelExportsAsScript.AmazonDmSv20160101DescribeMetadataModelExportsAsScript,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeMetadataModelExportsAsScript](src/models/xamz-target-describe-metadata-model-exports-as-script.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeMetadataModelExportsAsScript(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeMetadataModelExportsAsScriptError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeMetadataModelExportsAsScript(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeMetadataModelExportsAsScriptError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeMetadataModelExportsToTarget(request: Operations.DescribeMetadataModelExportsToTargetRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeMetadataModelExportsToTargetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a paginated list of metadata model export requests for a migration project, initiated by StartMetadataModelExportToTarget. Required permissions: dms:ListMetadataModelExports. For more information, see Actions, resources, and condition keys for Database Migration Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeMetadataModelExportsToTarget({
    xAmzTarget:
      XAmzTargetDescribeMetadataModelExportsToTarget.AmazonDmSv20160101DescribeMetadataModelExportsToTarget,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeMetadataModelExportsToTargetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeMetadataModelExportsToTarget({
    xAmzTarget:
      XAmzTargetDescribeMetadataModelExportsToTarget.AmazonDmSv20160101DescribeMetadataModelExportsToTarget,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeMetadataModelExportsToTarget](src/models/xamz-target-describe-metadata-model-exports-to-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeMetadataModelExportsToTarget(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeMetadataModelExportsToTargetError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeMetadataModelExportsToTarget(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeMetadataModelExportsToTargetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeMetadataModelImports(request: Operations.DescribeMetadataModelImportsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeMetadataModelImportsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a paginated list of metadata model import requests for a migration project, initiated by StartMetadataModelImport. Required permissions: dms:DescribeMetadataModelImports. For more information, see Actions, resources, and condition keys for Database Migration Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeMetadataModelImports({
    xAmzTarget: XAmzTargetDescribeMetadataModelImports.AmazonDmSv20160101DescribeMetadataModelImports,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeMetadataModelImportsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeMetadataModelImports({
    xAmzTarget: XAmzTargetDescribeMetadataModelImports.AmazonDmSv20160101DescribeMetadataModelImports,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeMetadataModelImports](src/models/xamz-target-describe-metadata-model-imports.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeMetadataModelImports(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeMetadataModelImportsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeMetadataModelImports(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeMetadataModelImportsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeReplicationTableStatistics(request: Operations.DescribeReplicationTableStatisticsRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeReplicationTableStatisticsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns table and schema statistics for one or more provisioned replications that use a given DMS Serverless replication configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeReplicationTableStatistics({
    xAmzTarget:
      XAmzTargetDescribeReplicationTableStatistics.AmazonDmSv20160101DescribeReplicationTableStatistics,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeReplicationTableStatisticsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeReplicationTableStatistics({
    xAmzTarget:
      XAmzTargetDescribeReplicationTableStatistics.AmazonDmSv20160101DescribeReplicationTableStatistics,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeReplicationTableStatistics](src/models/xamz-target-describe-replication-table-statistics.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeReplicationTableStatistics(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeReplicationTableStatisticsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeReplicationTableStatistics(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeReplicationTableStatisticsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTargetSelectionRules(request: Operations.GetTargetSelectionRulesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetTargetSelectionRulesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Converts source selection rules into their target counterparts for schema conversion operations. Required permissions: dms:GetTargetSelectionRules. For more information, see Actions, resources, and condition keys for Database Migration Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getTargetSelectionRules({
    xAmzTarget: XAmzTargetGetTargetSelectionRules.AmazonDmSv20160101GetTargetSelectionRules,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetTargetSelectionRulesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getTargetSelectionRules({
    xAmzTarget: XAmzTargetGetTargetSelectionRules.AmazonDmSv20160101GetTargetSelectionRules,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetTargetSelectionRules](src/models/xamz-target-get-target-selection-rules.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getTargetSelectionRules(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetTargetSelectionRulesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getTargetSelectionRules(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetTargetSelectionRulesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyConversionConfiguration(request: Operations.ModifyConversionConfigurationRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ModifyConversionConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the specified schema conversion configuration using the provided parameters. Required permissions: dms:UpdateConversionConfiguration. For more information, see Actions, resources, and condition keys for Database Migration Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.modifyConversionConfiguration({
    xAmzTarget: XAmzTargetModifyConversionConfiguration.AmazonDmSv20160101ModifyConversionConfiguration,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ModifyConversionConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .modifyConversionConfiguration({
    xAmzTarget: XAmzTargetModifyConversionConfiguration.AmazonDmSv20160101ModifyConversionConfiguration,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetModifyConversionConfiguration](src/models/xamz-target-modify-conversion-configuration.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.modifyConversionConfiguration(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ModifyConversionConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.modifyConversionConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ModifyConversionConfigurationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>moveReplicationTask2(request: Operations.MoveReplicationTask2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.MoveReplicationTask2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Moves a replication task from its current replication instance to a different target replication instance using the specified parameters. The target replication instance must be created with the same or later DMS version as the current replication instance.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.moveReplicationTask2({
    xAmzTarget: XAmzTargetMoveReplicationTask.AmazonDmSv20160101MoveReplicationTask,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.MoveReplicationTask2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .moveReplicationTask2({ xAmzTarget: XAmzTargetMoveReplicationTask.AmazonDmSv20160101MoveReplicationTask })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetMoveReplicationTask](src/models/xamz-target-move-replication-task.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.moveReplicationTask2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.MoveReplicationTask2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.moveReplicationTask2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.MoveReplicationTask2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>rebootReplicationInstance2(request: Operations.RebootReplicationInstance2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.RebootReplicationInstance2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Reboots a replication instance. Rebooting results in a momentary outage, until the replication instance becomes available again.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.rebootReplicationInstance2({
    xAmzTarget: XAmzTargetRebootReplicationInstance.AmazonDmSv20160101RebootReplicationInstance,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.RebootReplicationInstance2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .rebootReplicationInstance2({
    xAmzTarget: XAmzTargetRebootReplicationInstance.AmazonDmSv20160101RebootReplicationInstance,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRebootReplicationInstance](src/models/xamz-target-reboot-replication-instance.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.rebootReplicationInstance2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.RebootReplicationInstance2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.rebootReplicationInstance2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.RebootReplicationInstance2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>refreshSchemas2(request: Operations.RefreshSchemas2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.RefreshSchemas2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Populates the schema for the specified endpoint. This is an asynchronous operation and can take several minutes. You can check the status of this operation by calling the DescribeRefreshSchemasStatus operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.refreshSchemas2({
    xAmzTarget: XAmzTargetRefreshSchemas.AmazonDmSv20160101RefreshSchemas,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.RefreshSchemas2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .refreshSchemas2({ xAmzTarget: XAmzTargetRefreshSchemas.AmazonDmSv20160101RefreshSchemas })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRefreshSchemas](src/models/xamz-target-refresh-schemas.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.refreshSchemas2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.RefreshSchemas2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.refreshSchemas2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.RefreshSchemas2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>reloadReplicationTables(request: Operations.ReloadReplicationTablesRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ReloadReplicationTablesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Reloads the target database table with the source data for a given DMS Serverless replication configuration. You can only use this operation with a task in the RUNNING state, otherwise the service will throw an InvalidResourceStateFault exception.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.reloadReplicationTables({
    xAmzTarget: XAmzTargetReloadReplicationTables.AmazonDmSv20160101ReloadReplicationTables,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ReloadReplicationTablesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .reloadReplicationTables({
    xAmzTarget: XAmzTargetReloadReplicationTables.AmazonDmSv20160101ReloadReplicationTables,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetReloadReplicationTables](src/models/xamz-target-reload-replication-tables.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.reloadReplicationTables(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ReloadReplicationTablesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.reloadReplicationTables(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ReloadReplicationTablesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>reloadTables2(request: Operations.ReloadTables2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ReloadTables2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Reloads the target database table with the source data. You can only use this operation with a task in the RUNNING state, otherwise the service will throw an InvalidResourceStateFault exception.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.reloadTables2({
    xAmzTarget: XAmzTargetReloadTables.AmazonDmSv20160101ReloadTables,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ReloadTables2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .reloadTables2({ xAmzTarget: XAmzTargetReloadTables.AmazonDmSv20160101ReloadTables })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetReloadTables](src/models/xamz-target-reload-tables.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.reloadTables2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ReloadTables2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.reloadTables2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ReloadTables2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startExtensionPackAssociation(request: Operations.StartExtensionPackAssociationRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.StartExtensionPackAssociationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Queues the installation of the extension pack on your target database. If other requests created by Start* operations are already in the migration project's queue, the installation begins after they complete. This operation requires a non-virtual target data provider. If the extension pack already exists, the operation reinstalls it. To ensure compatibility, reconvert your database objects if the version has changed since your last conversion. For more information, see Using extension packs in DMS Schema Conversion. To check the status of the request, call DescribeExtensionPackAssociations using the returned RequestIdentifier as a filter. Required permissions: dms:AssociateExtensionPack. For more information, see Actions, resources, and condition keys for Database Migration Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.startExtensionPackAssociation({
    xAmzTarget: XAmzTargetStartExtensionPackAssociation.AmazonDmSv20160101StartExtensionPackAssociation,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartExtensionPackAssociationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .startExtensionPackAssociation({
    xAmzTarget: XAmzTargetStartExtensionPackAssociation.AmazonDmSv20160101StartExtensionPackAssociation,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartExtensionPackAssociation](src/models/xamz-target-start-extension-pack-association.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startExtensionPackAssociation(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.StartExtensionPackAssociationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startExtensionPackAssociation(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.StartExtensionPackAssociationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startMetadataModelExportAsScript(request: Operations.StartMetadataModelExportAsScriptRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.StartMetadataModelExportAsScriptError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Queues an export of metadata models (database objects such as tables, views, and procedures) as a data definition language (DDL) script. The script is stored as a ZIP archive in the Amazon S3 bucket associated with the migration project. If other requests created by Start* operations are already in the migration project's queue, the export begins after they complete. When exporting from the target metadata tree, the export applies only to metadata models created by conversion. Metadata models imported from the database are skipped. To check the status of the export request, call DescribeMetadataModelExportsAsScript using the returned RequestIdentifier as a filter. Required permissions: dms:StartMetadataModelExportAsScripts. For more information, see Actions, resources, and condition keys for Database Migration Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.startMetadataModelExportAsScript({
    xAmzTarget: XAmzTargetStartMetadataModelExportAsScript.AmazonDmSv20160101StartMetadataModelExportAsScript,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartMetadataModelExportAsScriptError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .startMetadataModelExportAsScript({
    xAmzTarget: XAmzTargetStartMetadataModelExportAsScript.AmazonDmSv20160101StartMetadataModelExportAsScript,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartMetadataModelExportAsScript](src/models/xamz-target-start-metadata-model-export-as-script.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startMetadataModelExportAsScript(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.StartMetadataModelExportAsScriptError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startMetadataModelExportAsScript(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.StartMetadataModelExportAsScriptError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startMetadataModelExportToTarget(request: Operations.StartMetadataModelExportToTargetRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.StartMetadataModelExportToTargetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Queues an export of the selected converted metadata models (database objects such as tables, views, and procedures) to your target database. If other requests created by Start* operations are already in the migration project's queue, the export begins after they complete. This operation requires a non-virtual target data provider. The export applies only metadata models created by conversion. Metadata models imported from the database are skipped. If objects with the same name already exist on the target database, the export overwrites them. The operation installs the extension pack on the target database. For more information, see Using extension packs in DMS Schema Conversion. To check the status of the export request, call DescribeMetadataModelExportsToTarget using the returned RequestIdentifier as a filter. Required permissions: dms:StartMetadataModelExportToTarget. For more information, see Actions, resources, and condition keys for Database Migration Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.startMetadataModelExportToTarget({
    xAmzTarget: XAmzTargetStartMetadataModelExportToTarget.AmazonDmSv20160101StartMetadataModelExportToTarget,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartMetadataModelExportToTargetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .startMetadataModelExportToTarget({
    xAmzTarget: XAmzTargetStartMetadataModelExportToTarget.AmazonDmSv20160101StartMetadataModelExportToTarget,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartMetadataModelExportToTarget](src/models/xamz-target-start-metadata-model-export-to-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startMetadataModelExportToTarget(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.StartMetadataModelExportToTargetError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startMetadataModelExportToTarget(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.StartMetadataModelExportToTargetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startMetadataModelImport(request: Operations.StartMetadataModelImportRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.StartMetadataModelImportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Queues an import of metadata models (database objects such as tables, views, and procedures) from your data provider into the metadata tree. If other requests created by Start* operations are already in the migration project's queue, the import begins after they complete. To check the status of the import request, call DescribeMetadataModelImports using the returned RequestIdentifier as a filter. Required permissions: dms:StartMetadataModelImport. For more information, see Actions, resources, and condition keys for Database Migration Service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.startMetadataModelImport({
    xAmzTarget: XAmzTargetStartMetadataModelImport.AmazonDmSv20160101StartMetadataModelImport,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.StartMetadataModelImportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .startMetadataModelImport({
    xAmzTarget: XAmzTargetStartMetadataModelImport.AmazonDmSv20160101StartMetadataModelImport,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartMetadataModelImport](src/models/xamz-target-start-metadata-model-import.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.startMetadataModelImport(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.StartMetadataModelImportError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.startMetadataModelImport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.StartMetadataModelImportError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ReplicationApi

> Source: [ReplicationApi](src/resources/replication-api.ts)

<details>
<summary><code>describeReplications(request: ReplicationApi.DescribeReplicationsRequest, options?: RequestOptions): ApiPromise&lt;undefined, ReplicationApi.DescribeReplicationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides details on replication progress by returning status information for one or more provisioned DMS Serverless replications.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.replicationApi.describeReplications({
    xAmzTarget: XAmzTargetAwsDatabaseMigrationServiceReplicationApi.AmazonDmSv20160101DescribeReplications,
  });
} catch (err) {
  // TODO: Handle 'err' of type ReplicationApi.DescribeReplicationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.replicationApi
  .describeReplications({
    xAmzTarget: XAmzTargetAwsDatabaseMigrationServiceReplicationApi.AmazonDmSv20160101DescribeReplications,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsDatabaseMigrationServiceReplicationApi](src/models/xamz-target-aws-database-migration-service-replication-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.replicationApi.describeReplications(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ReplicationApi.DescribeReplicationsError](src/resources/replication-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.replicationApi.describeReplications(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ReplicationApi.DescribeReplicationsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startReplication(request: ReplicationApi.StartReplicationRequest, options?: RequestOptions): ApiPromise&lt;undefined, ReplicationApi.StartReplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

For a given DMS Serverless replication configuration, DMS connects to the source endpoint and collects the metadata to analyze the replication workload. Using this metadata, DMS then computes and provisions the required capacity and starts replicating to the target endpoint using the server resources that DMS has provisioned for the DMS Serverless replication.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.replicationApi.startReplication({
    xAmzTarget: XAmzTargetStartReplication.AmazonDmSv20160101StartReplication,
  });
} catch (err) {
  // TODO: Handle 'err' of type ReplicationApi.StartReplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.replicationApi
  .startReplication({ xAmzTarget: XAmzTargetStartReplication.AmazonDmSv20160101StartReplication })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartReplication](src/models/xamz-target-start-replication.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.replicationApi.startReplication(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ReplicationApi.StartReplicationError](src/resources/replication-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.replicationApi.startReplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ReplicationApi.StartReplicationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopReplication(request: ReplicationApi.StopReplicationRequest, options?: RequestOptions): ApiPromise&lt;undefined, ReplicationApi.StopReplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

For a given DMS Serverless replication configuration, DMS stops any and all ongoing DMS Serverless replications. This command doesn't deprovision the stopped replications.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.replicationApi.stopReplication({
    xAmzTarget: XAmzTargetStopReplication.AmazonDmSv20160101StopReplication,
  });
} catch (err) {
  // TODO: Handle 'err' of type ReplicationApi.StopReplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.replicationApi
  .stopReplication({ xAmzTarget: XAmzTargetStopReplication.AmazonDmSv20160101StopReplication })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStopReplication](src/models/xamz-target-stop-replication.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.replicationApi.stopReplication(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ReplicationApi.StopReplicationError](src/resources/replication-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.replicationApi.stopReplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ReplicationApi.StopReplicationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ReplicationConfigApi

> Source: [ReplicationConfigApi](src/resources/replication-config-api.ts)

<details>
<summary><code>createReplicationConfig(request: ReplicationConfigApi.CreateReplicationConfigRequest, options?: RequestOptions): ApiPromise&lt;undefined, ReplicationConfigApi.CreateReplicationConfigError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a configuration that you can later provide to configure and start an DMS Serverless replication. You can also provide options to validate the configuration inputs before you start the replication.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.replicationConfigApi.createReplicationConfig({
    xAmzTarget:
      XAmzTargetAwsDatabaseMigrationServiceReplicationConfigApi.AmazonDmSv20160101CreateReplicationConfig,
  });
} catch (err) {
  // TODO: Handle 'err' of type ReplicationConfigApi.CreateReplicationConfigError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.replicationConfigApi
  .createReplicationConfig({
    xAmzTarget:
      XAmzTargetAwsDatabaseMigrationServiceReplicationConfigApi.AmazonDmSv20160101CreateReplicationConfig,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsDatabaseMigrationServiceReplicationConfigApi](src/models/xamz-target-aws-database-migration-service-replication-config-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.replicationConfigApi.createReplicationConfig(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ReplicationConfigApi.CreateReplicationConfigError](src/resources/replication-config-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.replicationConfigApi.createReplicationConfig(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ReplicationConfigApi.CreateReplicationConfigError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteReplicationConfig(request: ReplicationConfigApi.DeleteReplicationConfigRequest, options?: RequestOptions): ApiPromise&lt;undefined, ReplicationConfigApi.DeleteReplicationConfigError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an DMS Serverless replication configuration. This effectively deprovisions any and all replications that use this configuration. You can't delete the configuration for an DMS Serverless replication that is ongoing. You can delete the configuration when the replication is in a non-RUNNING and non-STARTING state.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.replicationConfigApi.deleteReplicationConfig({
    xAmzTarget: XAmzTargetDeleteReplicationConfig.AmazonDmSv20160101DeleteReplicationConfig,
  });
} catch (err) {
  // TODO: Handle 'err' of type ReplicationConfigApi.DeleteReplicationConfigError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.replicationConfigApi
  .deleteReplicationConfig({
    xAmzTarget: XAmzTargetDeleteReplicationConfig.AmazonDmSv20160101DeleteReplicationConfig,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteReplicationConfig](src/models/xamz-target-delete-replication-config.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.replicationConfigApi.deleteReplicationConfig(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ReplicationConfigApi.DeleteReplicationConfigError](src/resources/replication-config-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.replicationConfigApi.deleteReplicationConfig(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ReplicationConfigApi.DeleteReplicationConfigError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeReplicationConfigs(request: ReplicationConfigApi.DescribeReplicationConfigsRequest, options?: RequestOptions): ApiPromise&lt;undefined, ReplicationConfigApi.DescribeReplicationConfigsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns one or more existing DMS Serverless replication configurations as a list of structures.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.replicationConfigApi.describeReplicationConfigs({
    xAmzTarget: XAmzTargetDescribeReplicationConfigs.AmazonDmSv20160101DescribeReplicationConfigs,
  });
} catch (err) {
  // TODO: Handle 'err' of type ReplicationConfigApi.DescribeReplicationConfigsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.replicationConfigApi
  .describeReplicationConfigs({
    xAmzTarget: XAmzTargetDescribeReplicationConfigs.AmazonDmSv20160101DescribeReplicationConfigs,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeReplicationConfigs](src/models/xamz-target-describe-replication-configs.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.replicationConfigApi.describeReplicationConfigs(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ReplicationConfigApi.DescribeReplicationConfigsError](src/resources/replication-config-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.replicationConfigApi.describeReplicationConfigs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ReplicationConfigApi.DescribeReplicationConfigsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyReplicationConfig(request: ReplicationConfigApi.ModifyReplicationConfigRequest, options?: RequestOptions): ApiPromise&lt;undefined, ReplicationConfigApi.ModifyReplicationConfigError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies an existing DMS Serverless replication configuration that you can use to start a replication. This command includes input validation and logic to check the state of any replication that uses this configuration. You can only modify a replication configuration before any replication that uses it has started. As soon as you have initially started a replication with a given configuiration, you can't modify that configuration, even if you stop it. Other run statuses that allow you to run this command include FAILED and CREATED. A provisioning state that allows you to run this command is FAILED_PROVISION.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.replicationConfigApi.modifyReplicationConfig({
    xAmzTarget: XAmzTargetModifyReplicationConfig.AmazonDmSv20160101ModifyReplicationConfig,
  });
} catch (err) {
  // TODO: Handle 'err' of type ReplicationConfigApi.ModifyReplicationConfigError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.replicationConfigApi
  .modifyReplicationConfig({
    xAmzTarget: XAmzTargetModifyReplicationConfig.AmazonDmSv20160101ModifyReplicationConfig,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetModifyReplicationConfig](src/models/xamz-target-modify-replication-config.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.replicationConfigApi.modifyReplicationConfig(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ReplicationConfigApi.ModifyReplicationConfigError](src/resources/replication-config-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.replicationConfigApi.modifyReplicationConfig(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ReplicationConfigApi.ModifyReplicationConfigError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ReplicationInstances

> Source: [ReplicationInstances](src/resources/replication-instances.ts)

<details>
<summary><code>createReplicationInstance2(request: ReplicationInstances.CreateReplicationInstance2Request, options?: RequestOptions): ApiPromise&lt;undefined, ReplicationInstances.CreateReplicationInstance2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates the replication instance using the specified parameters. DMS requires that your account have certain roles with appropriate permissions before you can create a replication instance. For information on the required roles, see Creating the IAM Roles to Use With the CLI and DMS API. For information on the required permissions, see IAM Permissions Needed to Use DMS. If you don't specify a version when creating a replication instance, DMS will create the instance using the default engine version. For information about the default engine version, see Release Notes.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.replicationInstances.createReplicationInstance2({
    xAmzTarget: XAmzTargetCreateReplicationInstance.AmazonDmSv20160101CreateReplicationInstance,
  });
} catch (err) {
  // TODO: Handle 'err' of type ReplicationInstances.CreateReplicationInstance2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.replicationInstances
  .createReplicationInstance2({
    xAmzTarget: XAmzTargetCreateReplicationInstance.AmazonDmSv20160101CreateReplicationInstance,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateReplicationInstance](src/models/xamz-target-create-replication-instance.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.replicationInstances.createReplicationInstance2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ReplicationInstances.CreateReplicationInstance2Error](src/resources/replication-instances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.replicationInstances.createReplicationInstance2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ReplicationInstances.CreateReplicationInstance2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteReplicationInstance2(request: ReplicationInstances.DeleteReplicationInstance2Request, options?: RequestOptions): ApiPromise&lt;undefined, ReplicationInstances.DeleteReplicationInstance2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified replication instance. You must delete any migration tasks that are associated with the replication instance before you can delete it.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.replicationInstances.deleteReplicationInstance2({
    xAmzTarget: XAmzTargetDeleteReplicationInstance.AmazonDmSv20160101DeleteReplicationInstance,
  });
} catch (err) {
  // TODO: Handle 'err' of type ReplicationInstances.DeleteReplicationInstance2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.replicationInstances
  .deleteReplicationInstance2({
    xAmzTarget: XAmzTargetDeleteReplicationInstance.AmazonDmSv20160101DeleteReplicationInstance,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteReplicationInstance](src/models/xamz-target-delete-replication-instance.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.replicationInstances.deleteReplicationInstance2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ReplicationInstances.DeleteReplicationInstance2Error](src/resources/replication-instances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.replicationInstances.deleteReplicationInstance2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ReplicationInstances.DeleteReplicationInstance2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeReplicationInstances2(request: ReplicationInstances.DescribeReplicationInstances2Request, options?: RequestOptions): ApiPromise&lt;undefined, ReplicationInstances.DescribeReplicationInstances2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about replication instances for your account in the current region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.replicationInstances.describeReplicationInstances2({
    xAmzTarget: XAmzTargetDescribeReplicationInstances.AmazonDmSv20160101DescribeReplicationInstances,
  });
} catch (err) {
  // TODO: Handle 'err' of type ReplicationInstances.DescribeReplicationInstances2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.replicationInstances
  .describeReplicationInstances2({
    xAmzTarget: XAmzTargetDescribeReplicationInstances.AmazonDmSv20160101DescribeReplicationInstances,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeReplicationInstances](src/models/xamz-target-describe-replication-instances.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.replicationInstances.describeReplicationInstances2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ReplicationInstances.DescribeReplicationInstances2Error](src/resources/replication-instances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.replicationInstances.describeReplicationInstances2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ReplicationInstances.DescribeReplicationInstances2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyReplicationInstance2(request: ReplicationInstances.ModifyReplicationInstance2Request, options?: RequestOptions): ApiPromise&lt;undefined, ReplicationInstances.ModifyReplicationInstance2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the replication instance to apply new settings. You can change one or more parameters by specifying these parameters and the new values in the request. Some settings are applied during the maintenance window.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.replicationInstances.modifyReplicationInstance2({
    xAmzTarget: XAmzTargetModifyReplicationInstance.AmazonDmSv20160101ModifyReplicationInstance,
  });
} catch (err) {
  // TODO: Handle 'err' of type ReplicationInstances.ModifyReplicationInstance2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.replicationInstances
  .modifyReplicationInstance2({
    xAmzTarget: XAmzTargetModifyReplicationInstance.AmazonDmSv20160101ModifyReplicationInstance,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetModifyReplicationInstance](src/models/xamz-target-modify-replication-instance.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.replicationInstances.modifyReplicationInstance2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ReplicationInstances.ModifyReplicationInstance2Error](src/resources/replication-instances.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.replicationInstances.modifyReplicationInstance2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ReplicationInstances.ModifyReplicationInstance2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ReplicationTasks

> Source: [ReplicationTasks](src/resources/replication-tasks.ts)

<details>
<summary><code>createReplicationTask2(request: ReplicationTasks.CreateReplicationTask2Request, options?: RequestOptions): ApiPromise&lt;undefined, ReplicationTasks.CreateReplicationTask2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a replication task using the specified parameters.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.replicationTasks.createReplicationTask2({
    xAmzTarget: XAmzTargetCreateReplicationTask.AmazonDmSv20160101CreateReplicationTask,
  });
} catch (err) {
  // TODO: Handle 'err' of type ReplicationTasks.CreateReplicationTask2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.replicationTasks
  .createReplicationTask2({
    xAmzTarget: XAmzTargetCreateReplicationTask.AmazonDmSv20160101CreateReplicationTask,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateReplicationTask](src/models/xamz-target-create-replication-task.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.replicationTasks.createReplicationTask2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ReplicationTasks.CreateReplicationTask2Error](src/resources/replication-tasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.replicationTasks.createReplicationTask2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ReplicationTasks.CreateReplicationTask2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteReplicationTask2(request: ReplicationTasks.DeleteReplicationTask2Request, options?: RequestOptions): ApiPromise&lt;undefined, ReplicationTasks.DeleteReplicationTask2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified replication task.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.replicationTasks.deleteReplicationTask2({
    xAmzTarget: XAmzTargetDeleteReplicationTask.AmazonDmSv20160101DeleteReplicationTask,
  });
} catch (err) {
  // TODO: Handle 'err' of type ReplicationTasks.DeleteReplicationTask2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.replicationTasks
  .deleteReplicationTask2({
    xAmzTarget: XAmzTargetDeleteReplicationTask.AmazonDmSv20160101DeleteReplicationTask,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteReplicationTask](src/models/xamz-target-delete-replication-task.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.replicationTasks.deleteReplicationTask2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ReplicationTasks.DeleteReplicationTask2Error](src/resources/replication-tasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.replicationTasks.deleteReplicationTask2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ReplicationTasks.DeleteReplicationTask2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeReplicationTasks2(request: ReplicationTasks.DescribeReplicationTasks2Request, options?: RequestOptions): ApiPromise&lt;undefined, ReplicationTasks.DescribeReplicationTasks2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about replication tasks for your account in the current region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.replicationTasks.describeReplicationTasks2({
    xAmzTarget: XAmzTargetDescribeReplicationTasks.AmazonDmSv20160101DescribeReplicationTasks,
  });
} catch (err) {
  // TODO: Handle 'err' of type ReplicationTasks.DescribeReplicationTasks2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.replicationTasks
  .describeReplicationTasks2({
    xAmzTarget: XAmzTargetDescribeReplicationTasks.AmazonDmSv20160101DescribeReplicationTasks,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeReplicationTasks](src/models/xamz-target-describe-replication-tasks.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.replicationTasks.describeReplicationTasks2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ReplicationTasks.DescribeReplicationTasks2Error](src/resources/replication-tasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.replicationTasks.describeReplicationTasks2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ReplicationTasks.DescribeReplicationTasks2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>modifyReplicationTask2(request: ReplicationTasks.ModifyReplicationTask2Request, options?: RequestOptions): ApiPromise&lt;undefined, ReplicationTasks.ModifyReplicationTask2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Modifies the specified replication task. You can't modify the task endpoints. The task must be stopped before you can modify it. For more information about DMS tasks, see Working with Migration Tasks in the Database Migration Service User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.replicationTasks.modifyReplicationTask2({
    xAmzTarget: XAmzTargetModifyReplicationTask.AmazonDmSv20160101ModifyReplicationTask,
  });
} catch (err) {
  // TODO: Handle 'err' of type ReplicationTasks.ModifyReplicationTask2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.replicationTasks
  .modifyReplicationTask2({
    xAmzTarget: XAmzTargetModifyReplicationTask.AmazonDmSv20160101ModifyReplicationTask,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetModifyReplicationTask](src/models/xamz-target-modify-replication-task.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.replicationTasks.modifyReplicationTask2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ReplicationTasks.ModifyReplicationTask2Error](src/resources/replication-tasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.replicationTasks.modifyReplicationTask2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ReplicationTasks.ModifyReplicationTask2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startReplicationTask2(request: ReplicationTasks.StartReplicationTask2Request, options?: RequestOptions): ApiPromise&lt;undefined, ReplicationTasks.StartReplicationTask2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts the replication task. For more information about DMS tasks, see Working with Migration Tasks in the Database Migration Service User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.replicationTasks.startReplicationTask2({
    xAmzTarget: XAmzTargetStartReplicationTask.AmazonDmSv20160101StartReplicationTask,
  });
} catch (err) {
  // TODO: Handle 'err' of type ReplicationTasks.StartReplicationTask2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.replicationTasks
  .startReplicationTask2({
    xAmzTarget: XAmzTargetStartReplicationTask.AmazonDmSv20160101StartReplicationTask,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartReplicationTask](src/models/xamz-target-start-replication-task.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.replicationTasks.startReplicationTask2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ReplicationTasks.StartReplicationTask2Error](src/resources/replication-tasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.replicationTasks.startReplicationTask2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ReplicationTasks.StartReplicationTask2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopReplicationTask2(request: ReplicationTasks.StopReplicationTask2Request, options?: RequestOptions): ApiPromise&lt;undefined, ReplicationTasks.StopReplicationTask2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops the replication task.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.replicationTasks.stopReplicationTask2({
    xAmzTarget: XAmzTargetStopReplicationTask.AmazonDmSv20160101StopReplicationTask,
  });
} catch (err) {
  // TODO: Handle 'err' of type ReplicationTasks.StopReplicationTask2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.replicationTasks
  .stopReplicationTask2({ xAmzTarget: XAmzTargetStopReplicationTask.AmazonDmSv20160101StopReplicationTask })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStopReplicationTask](src/models/xamz-target-stop-replication-task.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.replicationTasks.stopReplicationTask2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[ReplicationTasks.StopReplicationTask2Error](src/resources/replication-tasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.replicationTasks.stopReplicationTask2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, ReplicationTasks.StopReplicationTask2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDmsError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

