import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DatabaseInstanceSoftwareDetailsResponse = {
  /**
   * The database engine of a database in a Fleet Advisor collector inventory, for example Microsoft
   * SQL Server.
   */
  engine?: string;
  /**
   * The database engine version of a database in a Fleet Advisor collector inventory, for example
   * 2019.
   */
  engineVersion?: string;
  /**
   * The database engine edition of a database in a Fleet Advisor collector inventory, for example
   * Express.
   */
  engineEdition?: string;
  /** The service pack level of the database. */
  servicePack?: string;
  /** The support level of the database, for example Mainstream support. */
  supportLevel?: string;
  /** The operating system architecture of the database. */
  osArchitecture?: number;
  /**
   * Information about the database engine software, for example Mainstream support ends on November
   * 14th, 2024.
   */
  tooltip?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const databaseInstanceSoftwareDetailsResponseSchema: Schema<DatabaseInstanceSoftwareDetailsResponse> =
  s.object<DatabaseInstanceSoftwareDetailsResponse>(
    {
      engine: s.optional(s.string()),
      engineVersion: s.optional(s.string()),
      engineEdition: s.optional(s.string()),
      servicePack: s.optional(s.string()),
      supportLevel: s.optional(s.string()),
      osArchitecture: s.optional(s.int()),
      tooltip: s.optional(s.string()),
      _keysMap: {
        engine: "Engine",
        engineVersion: "EngineVersion",
        engineEdition: "EngineEdition",
        servicePack: "ServicePack",
        supportLevel: "SupportLevel",
        osArchitecture: "OsArchitecture",
        tooltip: "Tooltip",
      },
    },
    { additionalProperties: s.json() },
  );
