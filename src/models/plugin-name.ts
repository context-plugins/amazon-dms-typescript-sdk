import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies the plugin to use to create a replication slot. The default value is pglogical. */
export const PluginName = {
  NoPreference: "no-preference",
  TestDecoding: "test-decoding",
  Pglogical: "pglogical",
} as const;
export type PluginName = (typeof PluginName)[keyof typeof PluginName] | (string & {});

export const pluginNameSchema: EnumSchema<PluginName> = s.enumOf<PluginName>(PluginName);
