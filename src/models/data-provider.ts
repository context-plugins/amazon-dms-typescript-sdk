import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataProviderSettingsSchema, type DataProviderSettings } from "./data-provider-settings.js";

export type DataProvider = {
  /** The name of the data provider. */
  dataProviderName?: string;
  /** The Amazon Resource Name (ARN) string that uniquely identifies the data provider. */
  dataProviderArn?: string;
  /** The time the data provider was created. */
  dataProviderCreationTime?: Date;
  /**
   * A description of the data provider. Descriptions can have up to 31 characters. A description
   * can contain only ASCII letters, digits, and hyphens ('-'). Also, it can't end with a hyphen or
   * contain two consecutive hyphens, and can only begin with a letter.
   */
  description?: string;
  /**
   * The type of database engine for the data provider. Valid values: aurora, aurora-postgresql,
   * db2, db2-zos, docdb, mariadb, mongodb, mysql, oracle, postgres, redshift, sqlserver, and
   * sybase. A value of aurora represents Amazon Aurora MySQL-Compatible Edition.
   */
  engine?: string;
  /** Indicates whether the data provider is virtual. */
  virtual?: boolean;
  /** Exactly one member is set. */
  settings?: DataProviderSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataProviderSchema: Schema<DataProvider> = s.object<DataProvider>(
  {
    dataProviderName: s.optional(s.string()),
    dataProviderArn: s.optional(s.string()),
    dataProviderCreationTime: s.optional(s.dateTime()),
    description: s.optional(s.string()),
    engine: s.optional(s.string()),
    virtual: s.optional(s.boolean()),
    settings: s.optional(s.lazy(() => dataProviderSettingsSchema)),
    _keysMap: {
      dataProviderName: "DataProviderName",
      dataProviderArn: "DataProviderArn",
      dataProviderCreationTime: "DataProviderCreationTime",
      description: "Description",
      engine: "Engine",
      virtual: "Virtual",
      settings: "Settings",
    },
  },
  { additionalProperties: s.json() },
);
