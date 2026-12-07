import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetDescribeConversionConfigurationSchema,
  type XAmzTargetDescribeConversionConfiguration,
} from "../models/xamz-target-describe-conversion-configuration.js";
import {
  xAmzTargetDescribeEngineVersionsSchema,
  type XAmzTargetDescribeEngineVersions,
} from "../models/xamz-target-describe-engine-versions.js";
import {
  xAmzTargetDescribeExtensionPackAssociationsSchema,
  type XAmzTargetDescribeExtensionPackAssociations,
} from "../models/xamz-target-describe-extension-pack-associations.js";
import {
  xAmzTargetDescribeMetadataModelChildrenSchema,
  type XAmzTargetDescribeMetadataModelChildren,
} from "../models/xamz-target-describe-metadata-model-children.js";
import {
  xAmzTargetDescribeMetadataModelExportsAsScriptSchema,
  type XAmzTargetDescribeMetadataModelExportsAsScript,
} from "../models/xamz-target-describe-metadata-model-exports-as-script.js";
import {
  xAmzTargetDescribeMetadataModelExportsToTargetSchema,
  type XAmzTargetDescribeMetadataModelExportsToTarget,
} from "../models/xamz-target-describe-metadata-model-exports-to-target.js";
import {
  xAmzTargetDescribeMetadataModelImportsSchema,
  type XAmzTargetDescribeMetadataModelImports,
} from "../models/xamz-target-describe-metadata-model-imports.js";
import {
  xAmzTargetDescribeMetadataModelSchema,
  type XAmzTargetDescribeMetadataModel,
} from "../models/xamz-target-describe-metadata-model.js";
import {
  xAmzTargetDescribeReplicationTableStatisticsSchema,
  type XAmzTargetDescribeReplicationTableStatistics,
} from "../models/xamz-target-describe-replication-table-statistics.js";
import {
  xAmzTargetGetTargetSelectionRulesSchema,
  type XAmzTargetGetTargetSelectionRules,
} from "../models/xamz-target-get-target-selection-rules.js";
import {
  xAmzTargetModifyConversionConfigurationSchema,
  type XAmzTargetModifyConversionConfiguration,
} from "../models/xamz-target-modify-conversion-configuration.js";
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
  xAmzTargetReloadReplicationTablesSchema,
  type XAmzTargetReloadReplicationTables,
} from "../models/xamz-target-reload-replication-tables.js";
import {
  xAmzTargetReloadTablesSchema,
  type XAmzTargetReloadTables,
} from "../models/xamz-target-reload-tables.js";
import {
  xAmzTargetStartExtensionPackAssociationSchema,
  type XAmzTargetStartExtensionPackAssociation,
} from "../models/xamz-target-start-extension-pack-association.js";
import {
  xAmzTargetStartMetadataModelExportAsScriptSchema,
  type XAmzTargetStartMetadataModelExportAsScript,
} from "../models/xamz-target-start-metadata-model-export-as-script.js";
import {
  xAmzTargetStartMetadataModelExportToTargetSchema,
  type XAmzTargetStartMetadataModelExportToTarget,
} from "../models/xamz-target-start-metadata-model-export-to-target.js";
import {
  xAmzTargetStartMetadataModelImportSchema,
  type XAmzTargetStartMetadataModelImport,
} from "../models/xamz-target-start-metadata-model-import.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Describe Conversion Configuration
   *
   * @remarks
   * Returns configuration parameters for a schema conversion project. Required permissions:
   * dms:DescribeConversionConfiguration. For more information, see Actions, resources, and
   * condition keys for Database Migration Service.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeConversionConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeConversionConfiguration(
    request: Operations.DescribeConversionConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeConversionConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeConversionConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeConversionConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeConversionConfigurationError,
      },
      options,
    );
  }

  /**
   * Describe Engine Versions
   *
   * @remarks
   * Returns information about the replication instance versions used in the project.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeEngineVersions(
    request: Operations.DescribeEngineVersionsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeEngineVersions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeEngineVersionsSchema },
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
   * Describe Extension Pack Associations
   *
   * @remarks
   * Returns a paginated list of extension pack installation requests for a migration project,
   * initiated by StartExtensionPackAssociation. Required permissions: dms:ListExtensionPacks. For
   * more information, see Actions, resources, and condition keys for Database Migration Service.
   *
   * @returns Success
   *
   * @throws {@link ApiError} when the API answers with an error status
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeExtensionPackAssociations(
    request: Operations.DescribeExtensionPackAssociationsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, ApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeExtensionPackAssociations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeExtensionPackAssociationsSchema,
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
   * Describe Metadata Model
   *
   * @remarks
   * Gets detailed information about the specified metadata model, including its definition and
   * corresponding converted objects in the target database if applicable. Required permissions:
   * dms:DescribeMetadataModel. For more information, see Actions, resources, and condition keys for
   * Database Migration Service.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeMetadataModelError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeMetadataModel(
    request: Operations.DescribeMetadataModelRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeMetadataModelError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeMetadataModel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeMetadataModelSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeMetadataModelError,
      },
      options,
    );
  }

  /**
   * Describe Metadata Model Children
   *
   * @remarks
   * Gets a list of child metadata models for the specified metadata model in the database
   * hierarchy. Required permissions: dms:DescribeMetadataModelChildren. For more information, see
   * Actions, resources, and condition keys for Database Migration Service.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeMetadataModelChildrenError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeMetadataModelChildren(
    request: Operations.DescribeMetadataModelChildrenRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeMetadataModelChildrenError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeMetadataModelChildren"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeMetadataModelChildrenSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeMetadataModelChildrenError,
      },
      options,
    );
  }

  /**
   * Describe Metadata Model Exports As Script
   *
   * @remarks
   * Returns a paginated list of metadata model export requests for a migration project, initiated
   * by StartMetadataModelExportAsScript. Required permissions: dms:ListMetadataModelExports. For
   * more information, see Actions, resources, and condition keys for Database Migration Service.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeMetadataModelExportsAsScriptError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeMetadataModelExportsAsScript(
    request: Operations.DescribeMetadataModelExportsAsScriptRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeMetadataModelExportsAsScriptError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeMetadataModelExportsAsScript"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeMetadataModelExportsAsScriptSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeMetadataModelExportsAsScriptError,
      },
      options,
    );
  }

  /**
   * Describe Metadata Model Exports To Target
   *
   * @remarks
   * Returns a paginated list of metadata model export requests for a migration project, initiated
   * by StartMetadataModelExportToTarget. Required permissions: dms:ListMetadataModelExports. For
   * more information, see Actions, resources, and condition keys for Database Migration Service.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeMetadataModelExportsToTargetError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeMetadataModelExportsToTarget(
    request: Operations.DescribeMetadataModelExportsToTargetRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeMetadataModelExportsToTargetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeMetadataModelExportsToTarget"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeMetadataModelExportsToTargetSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeMetadataModelExportsToTargetError,
      },
      options,
    );
  }

  /**
   * Describe Metadata Model Imports
   *
   * @remarks
   * Returns a paginated list of metadata model import requests for a migration project, initiated
   * by StartMetadataModelImport. Required permissions: dms:DescribeMetadataModelImports. For more
   * information, see Actions, resources, and condition keys for Database Migration Service.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeMetadataModelImportsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeMetadataModelImports(
    request: Operations.DescribeMetadataModelImportsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeMetadataModelImportsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeMetadataModelImports"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeMetadataModelImportsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeMetadataModelImportsError,
      },
      options,
    );
  }

  /**
   * Describe Replication Table Statistics
   *
   * @remarks
   * Returns table and schema statistics for one or more provisioned replications that use a given
   * DMS Serverless replication configuration.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeReplicationTableStatisticsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeReplicationTableStatistics(
    request: Operations.DescribeReplicationTableStatisticsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeReplicationTableStatisticsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeReplicationTableStatistics"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeReplicationTableStatisticsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeReplicationTableStatisticsError,
      },
      options,
    );
  }

  /**
   * Get Target Selection Rules
   *
   * @remarks
   * Converts source selection rules into their target counterparts for schema conversion
   * operations. Required permissions: dms:GetTargetSelectionRules. For more information, see
   * Actions, resources, and condition keys for Database Migration Service.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetTargetSelectionRulesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getTargetSelectionRules(
    request: Operations.GetTargetSelectionRulesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetTargetSelectionRulesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetTargetSelectionRules"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetGetTargetSelectionRulesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetTargetSelectionRulesError,
      },
      options,
    );
  }

  /**
   * Modify Conversion Configuration
   *
   * @remarks
   * Modifies the specified schema conversion configuration using the provided parameters. Required
   * permissions: dms:UpdateConversionConfiguration. For more information, see Actions, resources,
   * and condition keys for Database Migration Service.
   *
   * @returns Success
   *
   * @throws {@link Operations.ModifyConversionConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyConversionConfiguration(
    request: Operations.ModifyConversionConfigurationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ModifyConversionConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ModifyConversionConfiguration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetModifyConversionConfigurationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ModifyConversionConfigurationError,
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
   * @throws {@link Operations.MoveReplicationTask2Error} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  moveReplicationTask2(
    request: Operations.MoveReplicationTask2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.MoveReplicationTask2Error> {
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
        errorFactory: Operations.MoveReplicationTask2Error,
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
   * @throws {@link Operations.RebootReplicationInstance2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  rebootReplicationInstance2(
    request: Operations.RebootReplicationInstance2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.RebootReplicationInstance2Error> {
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
        errorFactory: Operations.RebootReplicationInstance2Error,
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
   * @throws {@link Operations.RefreshSchemas2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  refreshSchemas2(
    request: Operations.RefreshSchemas2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.RefreshSchemas2Error> {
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
        errorFactory: Operations.RefreshSchemas2Error,
      },
      options,
    );
  }

  /**
   * Reload Replication Tables
   *
   * @remarks
   * Reloads the target database table with the source data for a given DMS Serverless replication
   * configuration. You can only use this operation with a task in the RUNNING state, otherwise the
   * service will throw an InvalidResourceStateFault exception.
   *
   * @returns Success
   *
   * @throws {@link Operations.ReloadReplicationTablesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  reloadReplicationTables(
    request: Operations.ReloadReplicationTablesRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ReloadReplicationTablesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ReloadReplicationTables"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetReloadReplicationTablesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ReloadReplicationTablesError,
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
   * @throws {@link Operations.ReloadTables2Error} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  reloadTables2(
    request: Operations.ReloadTables2Request,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ReloadTables2Error> {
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
        errorFactory: Operations.ReloadTables2Error,
      },
      options,
    );
  }

  /**
   * Start Extension Pack Association
   *
   * @remarks
   * Queues the installation of the extension pack on your target database. If other requests
   * created by Start* operations are already in the migration project's queue, the installation
   * begins after they complete. This operation requires a non-virtual target data provider. If the
   * extension pack already exists, the operation reinstalls it. To ensure compatibility, reconvert
   * your database objects if the version has changed since your last conversion. For more
   * information, see Using extension packs in DMS Schema Conversion. To check the status of the
   * request, call DescribeExtensionPackAssociations using the returned RequestIdentifier as a
   * filter. Required permissions: dms:AssociateExtensionPack. For more information, see Actions,
   * resources, and condition keys for Database Migration Service.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartExtensionPackAssociationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startExtensionPackAssociation(
    request: Operations.StartExtensionPackAssociationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.StartExtensionPackAssociationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartExtensionPackAssociation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStartExtensionPackAssociationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.StartExtensionPackAssociationError,
      },
      options,
    );
  }

  /**
   * Start Metadata Model Export As Script
   *
   * @remarks
   * Queues an export of metadata models (database objects such as tables, views, and procedures) as
   * a data definition language (DDL) script. The script is stored as a ZIP archive in the Amazon S3
   * bucket associated with the migration project. If other requests created by Start* operations
   * are already in the migration project's queue, the export begins after they complete. When
   * exporting from the target metadata tree, the export applies only to metadata models created by
   * conversion. Metadata models imported from the database are skipped. To check the status of the
   * export request, call DescribeMetadataModelExportsAsScript using the returned RequestIdentifier
   * as a filter. Required permissions: dms:StartMetadataModelExportAsScripts. For more information,
   * see Actions, resources, and condition keys for Database Migration Service.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartMetadataModelExportAsScriptError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startMetadataModelExportAsScript(
    request: Operations.StartMetadataModelExportAsScriptRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.StartMetadataModelExportAsScriptError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartMetadataModelExportAsScript"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStartMetadataModelExportAsScriptSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.StartMetadataModelExportAsScriptError,
      },
      options,
    );
  }

  /**
   * Start Metadata Model Export To Target
   *
   * @remarks
   * Queues an export of the selected converted metadata models (database objects such as tables,
   * views, and procedures) to your target database. If other requests created by Start* operations
   * are already in the migration project's queue, the export begins after they complete. This
   * operation requires a non-virtual target data provider. The export applies only metadata models
   * created by conversion. Metadata models imported from the database are skipped. If objects with
   * the same name already exist on the target database, the export overwrites them. The operation
   * installs the extension pack on the target database. For more information, see Using extension
   * packs in DMS Schema Conversion. To check the status of the export request, call
   * DescribeMetadataModelExportsToTarget using the returned RequestIdentifier as a filter. Required
   * permissions: dms:StartMetadataModelExportToTarget. For more information, see Actions,
   * resources, and condition keys for Database Migration Service.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartMetadataModelExportToTargetError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startMetadataModelExportToTarget(
    request: Operations.StartMetadataModelExportToTargetRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.StartMetadataModelExportToTargetError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartMetadataModelExportToTarget"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStartMetadataModelExportToTargetSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.StartMetadataModelExportToTargetError,
      },
      options,
    );
  }

  /**
   * Start Metadata Model Import
   *
   * @remarks
   * Queues an import of metadata models (database objects such as tables, views, and procedures)
   * from your data provider into the metadata tree. If other requests created by Start* operations
   * are already in the migration project's queue, the import begins after they complete. To check
   * the status of the import request, call DescribeMetadataModelImports using the returned
   * RequestIdentifier as a filter. Required permissions: dms:StartMetadataModelImport. For more
   * information, see Actions, resources, and condition keys for Database Migration Service.
   *
   * @returns Success
   *
   * @throws {@link Operations.StartMetadataModelImportError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startMetadataModelImport(
    request: Operations.StartMetadataModelImportRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.StartMetadataModelImportError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartMetadataModelImport"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStartMetadataModelImportSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.StartMetadataModelImportError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type DescribeConversionConfigurationRequest = {
    xAmzTarget: XAmzTargetDescribeConversionConfiguration;
  };

  export class DescribeConversionConfigurationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeConversionConfigurationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeEngineVersionsRequest = {
    xAmzTarget: XAmzTargetDescribeEngineVersions;
  };

  export type DescribeExtensionPackAssociationsRequest = {
    xAmzTarget: XAmzTargetDescribeExtensionPackAssociations;
  };

  export type DescribeMetadataModelRequest = {
    xAmzTarget: XAmzTargetDescribeMetadataModel;
  };

  export class DescribeMetadataModelError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeMetadataModelError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeMetadataModelChildrenRequest = {
    xAmzTarget: XAmzTargetDescribeMetadataModelChildren;
  };

  export class DescribeMetadataModelChildrenError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeMetadataModelChildrenError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeMetadataModelExportsAsScriptRequest = {
    xAmzTarget: XAmzTargetDescribeMetadataModelExportsAsScript;
  };

  export class DescribeMetadataModelExportsAsScriptError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeMetadataModelExportsAsScriptError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeMetadataModelExportsToTargetRequest = {
    xAmzTarget: XAmzTargetDescribeMetadataModelExportsToTarget;
  };

  export class DescribeMetadataModelExportsToTargetError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeMetadataModelExportsToTargetError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeMetadataModelImportsRequest = {
    xAmzTarget: XAmzTargetDescribeMetadataModelImports;
  };

  export class DescribeMetadataModelImportsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeMetadataModelImportsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeReplicationTableStatisticsRequest = {
    xAmzTarget: XAmzTargetDescribeReplicationTableStatistics;
  };

  export class DescribeReplicationTableStatisticsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeReplicationTableStatisticsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetTargetSelectionRulesRequest = {
    xAmzTarget: XAmzTargetGetTargetSelectionRules;
  };

  export class GetTargetSelectionRulesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetTargetSelectionRulesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ModifyConversionConfigurationRequest = {
    xAmzTarget: XAmzTargetModifyConversionConfiguration;
  };

  export class ModifyConversionConfigurationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyConversionConfigurationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type MoveReplicationTask2Request = {
    xAmzTarget: XAmzTargetMoveReplicationTask;
  };

  export class MoveReplicationTask2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<MoveReplicationTask2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RebootReplicationInstance2Request = {
    xAmzTarget: XAmzTargetRebootReplicationInstance;
  };

  export class RebootReplicationInstance2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RebootReplicationInstance2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RefreshSchemas2Request = {
    xAmzTarget: XAmzTargetRefreshSchemas;
  };

  export class RefreshSchemas2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RefreshSchemas2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ReloadReplicationTablesRequest = {
    xAmzTarget: XAmzTargetReloadReplicationTables;
  };

  export class ReloadReplicationTablesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ReloadReplicationTablesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ReloadTables2Request = {
    xAmzTarget: XAmzTargetReloadTables;
  };

  export class ReloadTables2Error extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ReloadTables2Error> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartExtensionPackAssociationRequest = {
    xAmzTarget: XAmzTargetStartExtensionPackAssociation;
  };

  export class StartExtensionPackAssociationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartExtensionPackAssociationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartMetadataModelExportAsScriptRequest = {
    xAmzTarget: XAmzTargetStartMetadataModelExportAsScript;
  };

  export class StartMetadataModelExportAsScriptError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartMetadataModelExportAsScriptError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartMetadataModelExportToTargetRequest = {
    xAmzTarget: XAmzTargetStartMetadataModelExportToTarget;
  };

  export class StartMetadataModelExportToTargetError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartMetadataModelExportToTargetError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartMetadataModelImportRequest = {
    xAmzTarget: XAmzTargetStartMetadataModelImport;
  };

  export class StartMetadataModelImportError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartMetadataModelImportError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
