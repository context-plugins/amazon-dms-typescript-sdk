import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ImportCertificateMessage = {
  /**
   * A customer-assigned name for the certificate. Identifiers must begin with a letter and must
   * contain only ASCII letters, digits, and hyphens. They can't end with a hyphen or contain two
   * consecutive hyphens.
   */
  certificateIdentifier: string;
  /** The contents of a .pem file, which contains an X.509 certificate. */
  certificatePem?: string;
  /**
   * The location of an imported Oracle Wallet certificate for use with SSL. Provide the name of a
   * .sso file using the fileb:// prefix. You can't provide the certificate inline. Example:
   * filebase64("${path.root}/rds-ca-2019-root.sso")
   */
  certificateWallet?: string;
  /** The tags associated with the certificate. */
  tags?: Tag[];
  /**
   * An KMS key identifier that is used to encrypt the certificate. If you don't specify a value for
   * the KmsKeyId parameter, then DMS uses your default encryption key. KMS creates the default
   * encryption key for your Amazon Web Services account. Your Amazon Web Services account has a
   * different default encryption key for each Amazon Web Services Region.
   */
  kmsKeyId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const importCertificateMessageSchema: Schema<ImportCertificateMessage> =
  s.object<ImportCertificateMessage>(
    {
      certificateIdentifier: s.string(),
      certificatePem: s.optional(s.string()),
      certificateWallet: s.optional(s.string()),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      kmsKeyId: s.optional(s.string()),
      _keysMap: {
        certificateIdentifier: "CertificateIdentifier",
        certificatePem: "CertificatePem",
        certificateWallet: "CertificateWallet",
        tags: "Tags",
        kmsKeyId: "KmsKeyId",
      },
    },
    { additionalProperties: s.json() },
  );
