import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { AwsDatabaseMigrationService } from "./resources/aws-database-migration-service.js";
import { DataMigrationApi } from "./resources/data-migration-api.js";
import { DataProviderApi } from "./resources/data-provider-api.js";
import { Endpoints } from "./resources/endpoints.js";
import { InstanceProfileApi } from "./resources/instance-profile-api.js";
import { MetadataModelAssessment } from "./resources/metadata-model-assessment.js";
import { MetadataModelConversion } from "./resources/metadata-model-conversion.js";
import { MetadataModelCreation } from "./resources/metadata-model-creation.js";
import { MigrationProjectApi } from "./resources/migration-project-api.js";
import { Operations } from "./resources/operations.js";
import { ReplicationApi } from "./resources/replication-api.js";
import { ReplicationConfigApi } from "./resources/replication-config-api.js";
import { ReplicationInstances } from "./resources/replication-instances.js";
import { ReplicationTasks } from "./resources/replication-tasks.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for AWS Database Migration Service. 69 operation(s).
 */
export class AmazonDmsClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #awsDatabaseMigrationService?: AwsDatabaseMigrationService;
  #dataMigrationApi?: DataMigrationApi;
  #dataProviderApi?: DataProviderApi;
  #endpoints?: Endpoints;
  #instanceProfileApi?: InstanceProfileApi;
  #metadataModelAssessment?: MetadataModelAssessment;
  #metadataModelConversion?: MetadataModelConversion;
  #metadataModelCreation?: MetadataModelCreation;
  #migrationProjectApi?: MigrationProjectApi;
  #operations?: Operations;
  #replicationApi?: ReplicationApi;
  #replicationConfigApi?: ReplicationConfigApi;
  #replicationInstances?: ReplicationInstances;
  #replicationTasks?: ReplicationTasks;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_DMS_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonDmsClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get awsDatabaseMigrationService(): AwsDatabaseMigrationService {
    return (this.#awsDatabaseMigrationService ??= new AwsDatabaseMigrationService(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get dataMigrationApi(): DataMigrationApi {
    return (this.#dataMigrationApi ??= new DataMigrationApi(this.#rawClient, this.#servers, this.#auth));
  }

  get dataProviderApi(): DataProviderApi {
    return (this.#dataProviderApi ??= new DataProviderApi(this.#rawClient, this.#servers, this.#auth));
  }

  get endpoints(): Endpoints {
    return (this.#endpoints ??= new Endpoints(this.#rawClient, this.#servers, this.#auth));
  }

  get instanceProfileApi(): InstanceProfileApi {
    return (this.#instanceProfileApi ??= new InstanceProfileApi(this.#rawClient, this.#servers, this.#auth));
  }

  get metadataModelAssessment(): MetadataModelAssessment {
    return (this.#metadataModelAssessment ??= new MetadataModelAssessment(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get metadataModelConversion(): MetadataModelConversion {
    return (this.#metadataModelConversion ??= new MetadataModelConversion(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get metadataModelCreation(): MetadataModelCreation {
    return (this.#metadataModelCreation ??= new MetadataModelCreation(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get migrationProjectApi(): MigrationProjectApi {
    return (this.#migrationProjectApi ??= new MigrationProjectApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get replicationApi(): ReplicationApi {
    return (this.#replicationApi ??= new ReplicationApi(this.#rawClient, this.#servers, this.#auth));
  }

  get replicationConfigApi(): ReplicationConfigApi {
    return (this.#replicationConfigApi ??= new ReplicationConfigApi(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get replicationInstances(): ReplicationInstances {
    return (this.#replicationInstances ??= new ReplicationInstances(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get replicationTasks(): ReplicationTasks {
    return (this.#replicationTasks ??= new ReplicationTasks(this.#rawClient, this.#servers, this.#auth));
  }
}
