import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authTypeRedisSettingsSchema, type AuthTypeRedisSettings } from "./auth-type-redis-settings.js";
import { sslSecurityProtocolSchema, type SslSecurityProtocol } from "./ssl-security-protocol.js";

export type RedisSettings = {
  /** Fully qualified domain name of the endpoint. */
  serverName: string;
  /** Transmission Control Protocol (TCP) port for the endpoint. */
  port: number;
  /**
   * The connection to a Redis target endpoint using Transport Layer Security (TLS). Valid values
   * include plaintext and ssl-encryption. The default is ssl-encryption. The ssl-encryption option
   * makes an encrypted connection. Optionally, you can identify an Amazon Resource Name (ARN) for
   * an SSL certificate authority (CA) using the SslCaCertificateArn setting. If an ARN isn't given
   * for a CA, DMS uses the Amazon root CA. The plaintext option doesn't provide Transport Layer
   * Security (TLS) encryption for traffic between endpoint and database.
   */
  sslSecurityProtocol?: SslSecurityProtocol;
  /**
   * The type of authentication to perform when connecting to a Redis target. Options include none,
   * auth-token, and auth-role. The auth-token option requires an AuthPassword value to be provided.
   * The auth-role option requires AuthUserName and AuthPassword values to be provided.
   */
  authType?: AuthTypeRedisSettings;
  /**
   * The user name provided with the auth-role option of the AuthType setting for a Redis target
   * endpoint.
   */
  authUserName?: string;
  /**
   * The password provided with the auth-role and auth-token options of the AuthType setting for a
   * Redis target endpoint.
   */
  authPassword?: string;
  /**
   * The Amazon Resource Name (ARN) for the certificate authority (CA) that DMS uses to connect to
   * your Redis target endpoint.
   */
  sslCaCertificateArn?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const redisSettingsSchema: Schema<RedisSettings> = s.object<RedisSettings>(
  {
    serverName: s.string(),
    port: s.int(),
    sslSecurityProtocol: s.optional(s.lazy(() => sslSecurityProtocolSchema)),
    authType: s.optional(s.lazy(() => authTypeRedisSettingsSchema)),
    authUserName: s.optional(s.string()),
    authPassword: s.optional(s.string()),
    sslCaCertificateArn: s.optional(s.string()),
    _keysMap: {
      serverName: "ServerName",
      port: "Port",
      sslSecurityProtocol: "SslSecurityProtocol",
      authType: "AuthType",
      authUserName: "AuthUserName",
      authPassword: "AuthPassword",
      sslCaCertificateArn: "SslCaCertificateArn",
    },
  },
  { additionalProperties: s.json() },
);
