import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsDatabaseMigrationServiceDataProviderApiSchema,
  type XAmzTargetAwsDatabaseMigrationServiceDataProviderApi,
} from "../models/xamz-target-aws-database-migration-service-data-provider-api.js";
import {
  xAmzTargetDeleteDataProviderSchema,
  type XAmzTargetDeleteDataProvider,
} from "../models/xamz-target-delete-data-provider.js";
import {
  xAmzTargetDescribeDataProvidersSchema,
  type XAmzTargetDescribeDataProviders,
} from "../models/xamz-target-describe-data-providers.js";
import {
  xAmzTargetModifyDataProviderSchema,
  type XAmzTargetModifyDataProvider,
} from "../models/xamz-target-modify-data-provider.js";
import type { Servers } from "../servers.js";

export class DataProviderApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Data Provider
   *
   * @remarks
   * Creates a data provider using the provided settings. A data provider stores a data store type
   * and location information about your database. Required permissions: dms:CreateDataProvider. For
   * more information, see Actions, resources, and condition keys for Database Migration Service.
   *
   * @returns Success
   *
   * @throws {@link DataProviderApi.CreateDataProviderError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDataProvider(
    request: DataProviderApi.CreateDataProviderRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DataProviderApi.CreateDataProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateDataProvider"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsDatabaseMigrationServiceDataProviderApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DataProviderApi.CreateDataProviderError,
      },
      options,
    );
  }

  /**
   * Delete Data Provider
   *
   * @remarks
   * Deletes the specified data provider. Required permissions: dms:DeleteDataProvider. For more
   * information, see Actions, resources, and condition keys for Database Migration Service. All
   * migration projects associated with the data provider must be deleted or modified before you can
   * delete the data provider.
   *
   * @returns Success
   *
   * @throws {@link DataProviderApi.DeleteDataProviderError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDataProvider(
    request: DataProviderApi.DeleteDataProviderRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DataProviderApi.DeleteDataProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteDataProvider"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteDataProviderSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DataProviderApi.DeleteDataProviderError,
      },
      options,
    );
  }

  /**
   * Describe Data Providers
   *
   * @remarks
   * Returns a paginated list of data providers for your account in the current region. Required
   * permissions: dms:ListDataProviders. For more information, see Actions, resources, and condition
   * keys for Database Migration Service.
   *
   * @returns Success
   *
   * @throws {@link DataProviderApi.DescribeDataProvidersError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeDataProviders(
    request: DataProviderApi.DescribeDataProvidersRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DataProviderApi.DescribeDataProvidersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeDataProviders"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeDataProvidersSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DataProviderApi.DescribeDataProvidersError,
      },
      options,
    );
  }

  /**
   * Modify Data Provider
   *
   * @remarks
   * Modifies the specified data provider using the provided settings. Required permissions:
   * dms:UpdateDataProvider. For more information, see Actions, resources, and condition keys for
   * Database Migration Service. You must remove the data provider from all migration projects
   * before you can modify it.
   *
   * @returns Success
   *
   * @throws {@link DataProviderApi.ModifyDataProviderError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyDataProvider(
    request: DataProviderApi.ModifyDataProviderRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DataProviderApi.ModifyDataProviderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ModifyDataProvider"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetModifyDataProviderSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DataProviderApi.ModifyDataProviderError,
      },
      options,
    );
  }
}

export namespace DataProviderApi {
  export type CreateDataProviderRequest = {
    xAmzTarget: XAmzTargetAwsDatabaseMigrationServiceDataProviderApi;
  };

  export class CreateDataProviderError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateDataProviderError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteDataProviderRequest = {
    xAmzTarget: XAmzTargetDeleteDataProvider;
  };

  export class DeleteDataProviderError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDataProviderError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeDataProvidersRequest = {
    xAmzTarget: XAmzTargetDescribeDataProviders;
  };

  export class DescribeDataProvidersError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDataProvidersError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ModifyDataProviderRequest = {
    xAmzTarget: XAmzTargetModifyDataProvider;
  };

  export class ModifyDataProviderError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyDataProviderError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
