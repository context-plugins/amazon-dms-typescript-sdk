import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsDatabaseMigrationServiceDataMigrationApiSchema,
  type XAmzTargetAwsDatabaseMigrationServiceDataMigrationApi,
} from "../models/xamz-target-aws-database-migration-service-data-migration-api.js";
import {
  xAmzTargetDeleteDataMigrationSchema,
  type XAmzTargetDeleteDataMigration,
} from "../models/xamz-target-delete-data-migration.js";
import {
  xAmzTargetDescribeDataMigrationsSchema,
  type XAmzTargetDescribeDataMigrations,
} from "../models/xamz-target-describe-data-migrations.js";
import {
  xAmzTargetModifyDataMigrationSchema,
  type XAmzTargetModifyDataMigration,
} from "../models/xamz-target-modify-data-migration.js";
import {
  xAmzTargetStartDataMigrationSchema,
  type XAmzTargetStartDataMigration,
} from "../models/xamz-target-start-data-migration.js";
import {
  xAmzTargetStopDataMigrationSchema,
  type XAmzTargetStopDataMigration,
} from "../models/xamz-target-stop-data-migration.js";
import type { Servers } from "../servers.js";

export class DataMigrationApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Data Migration
   *
   * @remarks
   * Creates a data migration using the provided settings.
   *
   * @returns Success
   *
   * @throws {@link DataMigrationApi.CreateDataMigrationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  createDataMigration(
    request: DataMigrationApi.CreateDataMigrationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DataMigrationApi.CreateDataMigrationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateDataMigration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsDatabaseMigrationServiceDataMigrationApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DataMigrationApi.CreateDataMigrationError,
      },
      options,
    );
  }

  /**
   * Delete Data Migration
   *
   * @remarks
   * Deletes the specified data migration.
   *
   * @returns Success
   *
   * @throws {@link DataMigrationApi.DeleteDataMigrationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  deleteDataMigration(
    request: DataMigrationApi.DeleteDataMigrationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DataMigrationApi.DeleteDataMigrationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteDataMigration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteDataMigrationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DataMigrationApi.DeleteDataMigrationError,
      },
      options,
    );
  }

  /**
   * Describe Data Migrations
   *
   * @remarks
   * Returns information about data migrations.
   *
   * @returns Success
   *
   * @throws {@link DataMigrationApi.DescribeDataMigrationsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeDataMigrations(
    request: DataMigrationApi.DescribeDataMigrationsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DataMigrationApi.DescribeDataMigrationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeDataMigrations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeDataMigrationsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DataMigrationApi.DescribeDataMigrationsError,
      },
      options,
    );
  }

  /**
   * Modify Data Migration
   *
   * @remarks
   * Modifies an existing DMS data migration.
   *
   * @returns Success
   *
   * @throws {@link DataMigrationApi.ModifyDataMigrationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  modifyDataMigration(
    request: DataMigrationApi.ModifyDataMigrationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DataMigrationApi.ModifyDataMigrationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ModifyDataMigration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetModifyDataMigrationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DataMigrationApi.ModifyDataMigrationError,
      },
      options,
    );
  }

  /**
   * Start Data Migration
   *
   * @remarks
   * Starts the specified data migration.
   *
   * @returns Success
   *
   * @throws {@link DataMigrationApi.StartDataMigrationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startDataMigration(
    request: DataMigrationApi.StartDataMigrationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DataMigrationApi.StartDataMigrationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartDataMigration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStartDataMigrationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DataMigrationApi.StartDataMigrationError,
      },
      options,
    );
  }

  /**
   * Stop Data Migration
   *
   * @remarks
   * Stops the specified data migration.
   *
   * @returns Success
   *
   * @throws {@link DataMigrationApi.StopDataMigrationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  stopDataMigration(
    request: DataMigrationApi.StopDataMigrationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, DataMigrationApi.StopDataMigrationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StopDataMigration"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStopDataMigrationSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: DataMigrationApi.StopDataMigrationError,
      },
      options,
    );
  }
}

export namespace DataMigrationApi {
  export type CreateDataMigrationRequest = {
    xAmzTarget: XAmzTargetAwsDatabaseMigrationServiceDataMigrationApi;
  };

  export class CreateDataMigrationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateDataMigrationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DeleteDataMigrationRequest = {
    xAmzTarget: XAmzTargetDeleteDataMigration;
  };

  export class DeleteDataMigrationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDataMigrationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeDataMigrationsRequest = {
    xAmzTarget: XAmzTargetDescribeDataMigrations;
  };

  export class DescribeDataMigrationsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDataMigrationsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ModifyDataMigrationRequest = {
    xAmzTarget: XAmzTargetModifyDataMigration;
  };

  export class ModifyDataMigrationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ModifyDataMigrationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartDataMigrationRequest = {
    xAmzTarget: XAmzTargetStartDataMigration;
  };

  export class StartDataMigrationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartDataMigrationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StopDataMigrationRequest = {
    xAmzTarget: XAmzTargetStopDataMigration;
  };

  export class StopDataMigrationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StopDataMigrationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
