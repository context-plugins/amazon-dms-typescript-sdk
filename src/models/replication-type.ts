import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the serverless replication. */
export const ReplicationType = {
  FullLoad: "full-load",
  Cdc: "cdc",
  FullLoadAndCdc: "full-load-and-cdc",
} as const;
export type ReplicationType = (typeof ReplicationType)[keyof typeof ReplicationType] | (string & {});

export const replicationTypeSchema: EnumSchema<ReplicationType> = s.enumOf<ReplicationType>(ReplicationType);
