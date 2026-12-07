import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsDatabaseMigrationServiceMetadataModelCreationApiSchema,
  type XAmzTargetAwsDatabaseMigrationServiceMetadataModelCreationApi,
} from "../models/xamz-target-aws-database-migration-service-metadata-model-creation-api.js";
import {
  xAmzTargetDescribeMetadataModelCreationsSchema,
  type XAmzTargetDescribeMetadataModelCreations,
} from "../models/xamz-target-describe-metadata-model-creations.js";
import {
  xAmzTargetStartMetadataModelCreationSchema,
  type XAmzTargetStartMetadataModelCreation,
} from "../models/xamz-target-start-metadata-model-creation.js";
import type { Servers } from "../servers.js";

export class MetadataModelCreation {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Metadata Model Creation
   *
   * @remarks
   * Cancels a single metadata model creation operation that was started with
   * StartMetadataModelCreation. Required permissions: dms:CancelMetadataModelCreation. For more
   * information, see Actions, resources, and condition keys for Database Migration Service.
   *
   * @returns Success
   *
   * @throws {@link MetadataModelCreation.CancelMetadataModelCreationError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelMetadataModelCreation(
    request: MetadataModelCreation.CancelMetadataModelCreationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, MetadataModelCreation.CancelMetadataModelCreationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CancelMetadataModelCreation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsDatabaseMigrationServiceMetadataModelCreationApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: MetadataModelCreation.CancelMetadataModelCreationError,
      },
      options,
    );
  }

  /**
   * Describe Metadata Model Creations
   *
   * @remarks
   * Returns a paginated list of metadata model creation requests for a migration project, initiated
   * by StartMetadataModelCreation. To cancel a queued or in-progress request, call
   * CancelMetadataModelCreation. Required permissions: dms:DescribeMetadataModelCreations. For more
   * information, see Actions, resources, and condition keys for Database Migration Service.
   *
   * @returns Success
   *
   * @throws {@link MetadataModelCreation.DescribeMetadataModelCreationsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeMetadataModelCreations(
    request: MetadataModelCreation.DescribeMetadataModelCreationsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, MetadataModelCreation.DescribeMetadataModelCreationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeMetadataModelCreations"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeMetadataModelCreationsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: MetadataModelCreation.DescribeMetadataModelCreationsError,
      },
      options,
    );
  }

  /**
   * Start Metadata Model Creation
   *
   * @remarks
   * Queues the creation of a metadata model in the source metadata tree. If other requests created
   * by Start* operations are already in the migration project's queue, the creation begins after
   * they complete. This operation supports only Microsoft SQL Server to Aurora PostgreSQL and
   * Microsoft SQL Server to Amazon RDS for PostgreSQL conversion paths. To check the status of the
   * creation request, call DescribeMetadataModelCreations using the returned RequestIdentifier as a
   * filter. To cancel a queued or in-progress request, call CancelMetadataModelCreation with the
   * returned RequestIdentifier. Calling StartMetadataModelImport with Refresh deletes metadata
   * models created by this operation. After the creation completes successfully: To evaluate
   * conversion complexity, call StartMetadataModelAssessment. To convert to the target database
   * format, call StartMetadataModelConversion. Required permissions:
   * dms:StartMetadataModelCreation. For more information, see Actions, resources, and condition
   * keys for Database Migration Service.
   *
   * @returns Success
   *
   * @throws {@link MetadataModelCreation.StartMetadataModelCreationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startMetadataModelCreation(
    request: MetadataModelCreation.StartMetadataModelCreationRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, MetadataModelCreation.StartMetadataModelCreationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartMetadataModelCreation"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStartMetadataModelCreationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: MetadataModelCreation.StartMetadataModelCreationError,
      },
      options,
    );
  }
}

export namespace MetadataModelCreation {
  export type CancelMetadataModelCreationRequest = {
    xAmzTarget: XAmzTargetAwsDatabaseMigrationServiceMetadataModelCreationApi;
  };

  export class CancelMetadataModelCreationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CancelMetadataModelCreationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeMetadataModelCreationsRequest = {
    xAmzTarget: XAmzTargetDescribeMetadataModelCreations;
  };

  export class DescribeMetadataModelCreationsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeMetadataModelCreationsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartMetadataModelCreationRequest = {
    xAmzTarget: XAmzTargetStartMetadataModelCreation;
  };

  export class StartMetadataModelCreationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartMetadataModelCreationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
