import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAwsDatabaseMigrationServiceMetadataModelConversionApiSchema,
  type XAmzTargetAwsDatabaseMigrationServiceMetadataModelConversionApi,
} from "../models/xamz-target-aws-database-migration-service-metadata-model-conversion-api.js";
import {
  xAmzTargetDescribeMetadataModelConversionsSchema,
  type XAmzTargetDescribeMetadataModelConversions,
} from "../models/xamz-target-describe-metadata-model-conversions.js";
import {
  xAmzTargetStartMetadataModelConversionSchema,
  type XAmzTargetStartMetadataModelConversion,
} from "../models/xamz-target-start-metadata-model-conversion.js";
import type { Servers } from "../servers.js";

export class MetadataModelConversion {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Metadata Model Conversion
   *
   * @remarks
   * Cancels a single metadata model conversion operation that was started with
   * StartMetadataModelConversion. Required permissions: dms:CancelMetadataModelConversion. For more
   * information, see Actions, resources, and condition keys for Database Migration Service.
   *
   * @returns Success
   *
   * @throws {@link MetadataModelConversion.CancelMetadataModelConversionError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  cancelMetadataModelConversion(
    request: MetadataModelConversion.CancelMetadataModelConversionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, MetadataModelConversion.CancelMetadataModelConversionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CancelMetadataModelConversion"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsDatabaseMigrationServiceMetadataModelConversionApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: MetadataModelConversion.CancelMetadataModelConversionError,
      },
      options,
    );
  }

  /**
   * Describe Metadata Model Conversions
   *
   * @remarks
   * Returns a paginated list of metadata model conversion requests for a migration project,
   * initiated by StartMetadataModelConversion. To cancel a queued or in-progress request, call
   * CancelMetadataModelConversion. Required permissions: dms:ListMetadataModelConversions. For more
   * information, see Actions, resources, and condition keys for Database Migration Service.
   *
   * @returns Success
   *
   * @throws {@link MetadataModelConversion.DescribeMetadataModelConversionsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  describeMetadataModelConversions(
    request: MetadataModelConversion.DescribeMetadataModelConversionsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, MetadataModelConversion.DescribeMetadataModelConversionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeMetadataModelConversions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeMetadataModelConversionsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: MetadataModelConversion.DescribeMetadataModelConversionsError,
      },
      options,
    );
  }

  /**
   * Start Metadata Model Conversion
   *
   * @remarks
   * Queues a conversion of the selected source metadata models (database objects such as tables,
   * views, and procedures) to the target database format. If other requests created by Start*
   * operations are already in the migration project's queue, the conversion begins after they
   * complete. The conversion request loads metadata models that are not yet in the metadata tree,
   * but does not reload metadata models that are already present. If your source database has
   * changed since the metadata was loaded, refresh the affected metadata models with
   * StartMetadataModelImport before calling this operation. If converted objects already exist in
   * the target metadata tree, the conversion overwrites them, including any manual edits. To check
   * the status of the conversion request, call DescribeMetadataModelConversions using the returned
   * RequestIdentifier as a filter. To cancel a queued or in-progress request, call
   * CancelMetadataModelConversion with the returned RequestIdentifier. After the conversion
   * completes successfully: To export a post-conversion assessment report, call
   * ExportMetadataModelAssessment. To retrieve converted code, use any of the following options:
   * DescribeMetadataModel and DescribeMetadata
   *
   * @returns Success
   *
   * @throws {@link MetadataModelConversion.StartMetadataModelConversionError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDmsError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  startMetadataModelConversion(
    request: MetadataModelConversion.StartMetadataModelConversionRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, MetadataModelConversion.StartMetadataModelConversionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartMetadataModelConversion"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetStartMetadataModelConversionSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: MetadataModelConversion.StartMetadataModelConversionError,
      },
      options,
    );
  }
}

export namespace MetadataModelConversion {
  export type CancelMetadataModelConversionRequest = {
    xAmzTarget: XAmzTargetAwsDatabaseMigrationServiceMetadataModelConversionApi;
  };

  export class CancelMetadataModelConversionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CancelMetadataModelConversionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeMetadataModelConversionsRequest = {
    xAmzTarget: XAmzTargetDescribeMetadataModelConversions;
  };

  export class DescribeMetadataModelConversionsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeMetadataModelConversionsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartMetadataModelConversionRequest = {
    xAmzTarget: XAmzTargetStartMetadataModelConversion;
  };

  export class StartMetadataModelConversionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartMetadataModelConversionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
