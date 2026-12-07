import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  docDbDataProviderSettingsSchema,
  type DocDbDataProviderSettings,
} from "./doc-db-data-provider-settings.js";
import {
  ibmDb2LuwDataProviderSettingsSchema,
  type IbmDb2LuwDataProviderSettings,
} from "./ibm-db2-luw-data-provider-settings.js";
import {
  ibmDb2ZOsDataProviderSettingsSchema,
  type IbmDb2ZOsDataProviderSettings,
} from "./ibm-db2-zos-data-provider-settings.js";
import {
  mariaDbDataProviderSettingsSchema,
  type MariaDbDataProviderSettings,
} from "./maria-db-data-provider-settings.js";
import {
  microsoftSqlServerDataProviderSettingsSchema,
  type MicrosoftSqlServerDataProviderSettings,
} from "./microsoft-sql-server-data-provider-settings.js";
import {
  mongoDbDataProviderSettingsSchema,
  type MongoDbDataProviderSettings,
} from "./mongo-db-data-provider-settings.js";
import {
  mySqlDataProviderSettingsSchema,
  type MySqlDataProviderSettings,
} from "./my-sql-data-provider-settings.js";
import {
  oracleDataProviderSettingsSchema,
  type OracleDataProviderSettings,
} from "./oracle-data-provider-settings.js";
import {
  postgreSqlDataProviderSettingsSchema,
  type PostgreSqlDataProviderSettings,
} from "./postgre-sql-data-provider-settings.js";
import {
  redshiftDataProviderSettingsSchema,
  type RedshiftDataProviderSettings,
} from "./redshift-data-provider-settings.js";
import {
  sybaseAseDataProviderSettingsSchema,
  type SybaseAseDataProviderSettings,
} from "./sybase-ase-data-provider-settings.js";

/** Exactly one member is set. */
export type DataProviderSettings = {
  redshiftSettings?: RedshiftDataProviderSettings;
  postgreSqlSettings?: PostgreSqlDataProviderSettings;
  mySqlSettings?: MySqlDataProviderSettings;
  oracleSettings?: OracleDataProviderSettings;
  sybaseAseSettings?: SybaseAseDataProviderSettings;
  microsoftSqlServerSettings?: MicrosoftSqlServerDataProviderSettings;
  docDbSettings?: DocDbDataProviderSettings;
  mariaDbSettings?: MariaDbDataProviderSettings;
  ibmDb2LuwSettings?: IbmDb2LuwDataProviderSettings;
  ibmDb2ZOsSettings?: IbmDb2ZOsDataProviderSettings;
  mongoDbSettings?: MongoDbDataProviderSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataProviderSettingsSchema: Schema<DataProviderSettings> = s.object<DataProviderSettings>(
  {
    redshiftSettings: s.optional(s.lazy(() => redshiftDataProviderSettingsSchema)),
    postgreSqlSettings: s.optional(s.lazy(() => postgreSqlDataProviderSettingsSchema)),
    mySqlSettings: s.optional(s.lazy(() => mySqlDataProviderSettingsSchema)),
    oracleSettings: s.optional(s.lazy(() => oracleDataProviderSettingsSchema)),
    sybaseAseSettings: s.optional(s.lazy(() => sybaseAseDataProviderSettingsSchema)),
    microsoftSqlServerSettings: s.optional(s.lazy(() => microsoftSqlServerDataProviderSettingsSchema)),
    docDbSettings: s.optional(s.lazy(() => docDbDataProviderSettingsSchema)),
    mariaDbSettings: s.optional(s.lazy(() => mariaDbDataProviderSettingsSchema)),
    ibmDb2LuwSettings: s.optional(s.lazy(() => ibmDb2LuwDataProviderSettingsSchema)),
    ibmDb2ZOsSettings: s.optional(s.lazy(() => ibmDb2ZOsDataProviderSettingsSchema)),
    mongoDbSettings: s.optional(s.lazy(() => mongoDbDataProviderSettingsSchema)),
    _keysMap: {
      redshiftSettings: "RedshiftSettings",
      postgreSqlSettings: "PostgreSqlSettings",
      mySqlSettings: "MySqlSettings",
      oracleSettings: "OracleSettings",
      sybaseAseSettings: "SybaseAseSettings",
      microsoftSqlServerSettings: "MicrosoftSqlServerSettings",
      docDbSettings: "DocDbSettings",
      mariaDbSettings: "MariaDbSettings",
      ibmDb2LuwSettings: "IbmDb2LuwSettings",
      ibmDb2ZOsSettings: "IbmDb2zOsSettings",
      mongoDbSettings: "MongoDbSettings",
    },
  },
  { additionalProperties: s.json() },
);
