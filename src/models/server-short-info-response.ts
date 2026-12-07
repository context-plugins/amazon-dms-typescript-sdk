import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServerShortInfoResponse = {
  /** The ID of a server in a Fleet Advisor collector inventory. */
  serverId?: string;
  /** The IP address of a server in a Fleet Advisor collector inventory. */
  ipAddress?: string;
  /** The name address of a server in a Fleet Advisor collector inventory. */
  serverName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serverShortInfoResponseSchema: Schema<ServerShortInfoResponse> =
  s.object<ServerShortInfoResponse>(
    {
      serverId: s.optional(s.string()),
      ipAddress: s.optional(s.string()),
      serverName: s.optional(s.string()),
      _keysMap: {
        serverId: "ServerId",
        ipAddress: "IpAddress",
        serverName: "ServerName",
      },
    },
    { additionalProperties: s.json() },
  );
