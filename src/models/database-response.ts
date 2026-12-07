import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  collectorShortInfoResponseSchema,
  type CollectorShortInfoResponse,
} from "./collector-short-info-response.js";
import {
  databaseInstanceSoftwareDetailsResponseSchema,
  type DatabaseInstanceSoftwareDetailsResponse,
} from "./database-instance-software-details-response.js";
import { serverShortInfoResponseSchema, type ServerShortInfoResponse } from "./server-short-info-response.js";

export type DatabaseResponse = {
  /** The ID of a database in a Fleet Advisor collector inventory. */
  databaseId?: string;
  /** The name of a database in a Fleet Advisor collector inventory. */
  databaseName?: string;
  /** The IP address of a database in a Fleet Advisor collector inventory. */
  ipAddress?: string;
  /** The number of schemas in a Fleet Advisor collector inventory database. */
  numberOfSchemas?: number;
  server?: ServerShortInfoResponse;
  softwareDetails?: DatabaseInstanceSoftwareDetailsResponse;
  /** A list of collectors associated with the database. */
  collectors?: CollectorShortInfoResponse[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const databaseResponseSchema: Schema<DatabaseResponse> = s.object<DatabaseResponse>(
  {
    databaseId: s.optional(s.string()),
    databaseName: s.optional(s.string()),
    ipAddress: s.optional(s.string()),
    numberOfSchemas: s.optional(s.int()),
    server: s.optional(s.lazy(() => serverShortInfoResponseSchema)),
    softwareDetails: s.optional(s.lazy(() => databaseInstanceSoftwareDetailsResponseSchema)),
    collectors: s.optional(s.array(s.lazy(() => collectorShortInfoResponseSchema))),
    _keysMap: {
      databaseId: "DatabaseId",
      databaseName: "DatabaseName",
      ipAddress: "IpAddress",
      numberOfSchemas: "NumberOfSchemas",
      server: "Server",
      softwareDetails: "SoftwareDetails",
      collectors: "Collectors",
    },
  },
  { additionalProperties: s.json() },
);
