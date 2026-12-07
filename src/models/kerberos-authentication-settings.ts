import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type KerberosAuthenticationSettings = {
  /**
   * Specifies the ID of the secret that stores the key cache file required for kerberos
   * authentication.
   */
  keyCacheSecretId?: string;
  /**
   * Specifies the Amazon Resource Name (ARN) of the IAM role that grants Amazon Web Services DMS
   * access to the secret containing key cache file for the kerberos authentication.
   */
  keyCacheSecretIamArn?: string;
  /** Specifies the contents of krb5 configuration file required for kerberos authentication. */
  krb5FileContents?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const kerberosAuthenticationSettingsSchema: Schema<KerberosAuthenticationSettings> =
  s.object<KerberosAuthenticationSettings>(
    {
      keyCacheSecretId: s.optional(s.string()),
      keyCacheSecretIamArn: s.optional(s.string()),
      krb5FileContents: s.optional(s.string()),
      _keysMap: {
        keyCacheSecretId: "KeyCacheSecretId",
        keyCacheSecretIamArn: "KeyCacheSecretIamArn",
        krb5FileContents: "Krb5FileContents",
      },
    },
    { additionalProperties: s.json() },
  );
