import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Certificate = {
  /**
   * A customer-assigned name for the certificate. Identifiers must begin with a letter and must
   * contain only ASCII letters, digits, and hyphens. They can't end with a hyphen or contain two
   * consecutive hyphens.
   */
  certificateIdentifier?: string;
  /** The date that the certificate was created. */
  certificateCreationDate?: Date;
  /** The contents of a .pem file, which contains an X.509 certificate. */
  certificatePem?: string;
  /**
   * The location of an imported Oracle Wallet certificate for use with SSL. Example:
   * filebase64("${path.root}/rds-ca-2019-root.sso")
   */
  certificateWallet?: string;
  /** The Amazon Resource Name (ARN) for the certificate. */
  certificateArn?: string;
  /** The owner of the certificate. */
  certificateOwner?: string;
  /** The beginning date that the certificate is valid. */
  validFromDate?: Date;
  /** The final date that the certificate is valid. */
  validToDate?: Date;
  /** The signing algorithm for the certificate. */
  signingAlgorithm?: string;
  /** The key length of the cryptographic algorithm being used. */
  keyLength?: number;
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

export const certificateSchema: Schema<Certificate> = s.object<Certificate>(
  {
    certificateIdentifier: s.optional(s.string()),
    certificateCreationDate: s.optional(s.dateTime()),
    certificatePem: s.optional(s.string()),
    certificateWallet: s.optional(s.string()),
    certificateArn: s.optional(s.string()),
    certificateOwner: s.optional(s.string()),
    validFromDate: s.optional(s.dateTime()),
    validToDate: s.optional(s.dateTime()),
    signingAlgorithm: s.optional(s.string()),
    keyLength: s.optional(s.int()),
    kmsKeyId: s.optional(s.string()),
    _keysMap: {
      certificateIdentifier: "CertificateIdentifier",
      certificateCreationDate: "CertificateCreationDate",
      certificatePem: "CertificatePem",
      certificateWallet: "CertificateWallet",
      certificateArn: "CertificateArn",
      certificateOwner: "CertificateOwner",
      validFromDate: "ValidFromDate",
      validToDate: "ValidToDate",
      signingAlgorithm: "SigningAlgorithm",
      keyLength: "KeyLength",
      kmsKeyId: "KmsKeyId",
    },
  },
  { additionalProperties: s.json() },
);
