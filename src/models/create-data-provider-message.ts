import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataProviderSettingsSchema, type DataProviderSettings } from "./data-provider-settings.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateDataProviderMessage = {
  /** A user-friendly name for the data provider. */
  dataProviderName?: string;
  /** A user-friendly description of the data provider. */
  description?: string;
  /**
   * The type of database engine for the data provider. Valid values: aurora, aurora-postgresql,
   * db2, db2-zos, docdb, mariadb, mongodb, mysql, oracle, postgres, redshift, sqlserver, and
   * sybase. A value of aurora represents Amazon Aurora MySQL-Compatible Edition.
   */
  engine: string;
  /** Indicates whether the data provider is virtual. */
  virtual?: boolean;
  /** Exactly one member is set. */
  settings: DataProviderSettings;
  /** One or more tags to be assigned to the data provider. */
  tags?: Tag[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDataProviderMessageSchema: Schema<CreateDataProviderMessage> =
  s.object<CreateDataProviderMessage>(
    {
      dataProviderName: s.optional(s.string()),
      description: s.optional(s.string()),
      engine: s.string(),
      virtual: s.optional(s.boolean()),
      settings: dataProviderSettingsSchema,
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      _keysMap: {
        dataProviderName: "DataProviderName",
        description: "Description",
        engine: "Engine",
        virtual: "Virtual",
        settings: "Settings",
        tags: "Tags",
      },
    },
    { additionalProperties: s.json() },
  );
