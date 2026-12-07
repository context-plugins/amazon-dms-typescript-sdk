import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The authentication type you use to access the MongoDB source endpoint. When when set to "no",
 * user name and password parameters are not used and can be empty.
 */
export const AuthType = {
  No: "no",
  Password: "password",
} as const;
export type AuthType = (typeof AuthType)[keyof typeof AuthType] | (string & {});

export const authTypeSchema: EnumSchema<AuthType> = s.enumOf<AuthType>(AuthType);
