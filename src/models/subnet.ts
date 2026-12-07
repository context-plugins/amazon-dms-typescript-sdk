import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { availabilityZoneSchema, type AvailabilityZone } from "./availability-zone.js";

export type Subnet = {
  /** The subnet identifier. */
  subnetIdentifier?: string;
  subnetAvailabilityZone?: AvailabilityZone;
  /** The status of the subnet. */
  subnetStatus?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const subnetSchema: Schema<Subnet> = s.object<Subnet>(
  {
    subnetIdentifier: s.optional(s.string()),
    subnetAvailabilityZone: s.optional(s.lazy(() => availabilityZoneSchema)),
    subnetStatus: s.optional(s.string()),
    _keysMap: {
      subnetIdentifier: "SubnetIdentifier",
      subnetAvailabilityZone: "SubnetAvailabilityZone",
      subnetStatus: "SubnetStatus",
    },
  },
  { additionalProperties: s.json() },
);
