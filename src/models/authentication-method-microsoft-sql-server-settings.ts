import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the authentication method to be used with Microsoft SQL Server. */
export const AuthenticationMethodMicrosoftSqlServerSettings = {
  Password: "password",
  Kerberos: "kerberos",
} as const;
export type AuthenticationMethodMicrosoftSqlServerSettings =
  | (typeof AuthenticationMethodMicrosoftSqlServerSettings)[keyof typeof AuthenticationMethodMicrosoftSqlServerSettings]
  | (string & {});

export const authenticationMethodMicrosoftSqlServerSettingsSchema: EnumSchema<AuthenticationMethodMicrosoftSqlServerSettings> =
  s.enumOf<AuthenticationMethodMicrosoftSqlServerSettings>(AuthenticationMethodMicrosoftSqlServerSettings);
