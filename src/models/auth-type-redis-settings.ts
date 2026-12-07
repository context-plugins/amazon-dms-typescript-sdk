import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of authentication to perform when connecting to a Redis target. Options include none,
 * auth-token, and auth-role. The auth-token option requires an AuthPassword value to be provided.
 * The auth-role option requires AuthUserName and AuthPassword values to be provided.
 */
export const AuthTypeRedisSettings = {
  None: "none",
  AuthRole: "auth-role",
  AuthToken: "auth-token",
} as const;
export type AuthTypeRedisSettings =
  | (typeof AuthTypeRedisSettings)[keyof typeof AuthTypeRedisSettings]
  | (string & {});

export const authTypeRedisSettingsSchema: EnumSchema<AuthTypeRedisSettings> =
  s.enumOf<AuthTypeRedisSettings>(AuthTypeRedisSettings);
