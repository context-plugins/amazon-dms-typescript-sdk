import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataProviderSettingsSchema, type DataProviderSettings } from "./data-provider-settings.js";

export type ModifyDataProviderMessage = {
  /**
   * The identifier of the data provider. Identifiers must begin with a letter and must contain only
   * ASCII letters, digits, and hyphens. They can't end with a hyphen, or contain two consecutive
   * hyphens.
   */
  dataProviderIdentifier: string;
  /** The name of the data provider. */
  dataProviderName?: string;
  /** A user-friendly description of the data provider. */
  description?: string;
  /**
   * The type of database engine for the data provider. Valid values: aurora, aurora-postgresql,
   * db2, db2-zos, docdb, mariadb, mongodb, mysql, oracle, postgres, redshift, sqlserver, and
   * sybase. A value of aurora represents Amazon Aurora MySQL-Compatible Edition.
   */
  engine?: string;
  /** Indicates whether the data provider is virtual. */
  virtual?: boolean;
  /**
   * If this attribute is Y, the current call to ModifyDataProvider replaces all existing data
   * provider settings with the exact settings that you specify in this call. If this attribute is
   * N, the current call to ModifyDataProvider does two things: It replaces any data provider
   * settings that already exist with new values, for settings with the same names. It creates new
   * data provider settings that you specify in the call, for settings with different names.
   */
  exactSettings?: boolean;
  /** Exactly one member is set. */
  settings?: DataProviderSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modifyDataProviderMessageSchema: Schema<ModifyDataProviderMessage> =
  s.object<ModifyDataProviderMessage>(
    {
      dataProviderIdentifier: s.string(),
      dataProviderName: s.optional(s.string()),
      description: s.optional(s.string()),
      engine: s.optional(s.string()),
      virtual: s.optional(s.boolean()),
      exactSettings: s.optional(s.boolean()),
      settings: s.optional(s.lazy(() => dataProviderSettingsSchema)),
      _keysMap: {
        dataProviderIdentifier: "DataProviderIdentifier",
        dataProviderName: "DataProviderName",
        description: "Description",
        engine: "Engine",
        virtual: "Virtual",
        exactSettings: "ExactSettings",
        settings: "Settings",
      },
    },
    { additionalProperties: s.json() },
  );
