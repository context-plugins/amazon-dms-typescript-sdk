import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the authentication method to be used with Oracle. */
export const AuthenticationMethodOracleSettings = {
  Password: "password",
  Kerberos: "kerberos",
} as const;
export type AuthenticationMethodOracleSettings =
  | (typeof AuthenticationMethodOracleSettings)[keyof typeof AuthenticationMethodOracleSettings]
  | (string & {});

export const authenticationMethodOracleSettingsSchema: EnumSchema<AuthenticationMethodOracleSettings> =
  s.enumOf<AuthenticationMethodOracleSettings>(AuthenticationMethodOracleSettings);
