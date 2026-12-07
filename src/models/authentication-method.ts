import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** This attribute allows you to specify the authentication method as "iam auth". */
export const AuthenticationMethod = {
  Password: "password",
  Iam: "iam",
} as const;
export type AuthenticationMethod =
  | (typeof AuthenticationMethod)[keyof typeof AuthenticationMethod]
  | (string & {});

export const authenticationMethodSchema: EnumSchema<AuthenticationMethod> =
  s.enumOf<AuthenticationMethod>(AuthenticationMethod);
