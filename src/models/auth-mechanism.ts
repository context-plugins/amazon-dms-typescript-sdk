import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The authentication mechanism you use to access the MongoDB source endpoint. For the default
 * value, in MongoDB version 2.x, "default" is "mongodb_cr". For MongoDB version 3.x or later,
 * "default" is "scram_sha_1". This setting isn't used when AuthType is set to "no".
 */
export const AuthMechanism = {
  Default: "default",
  MongodbCr: "mongodb_cr",
  ScramSha1: "scram_sha_1",
} as const;
export type AuthMechanism = (typeof AuthMechanism)[keyof typeof AuthMechanism] | (string & {});

export const authMechanismSchema: EnumSchema<AuthMechanism> = s.enumOf<AuthMechanism>(AuthMechanism);
