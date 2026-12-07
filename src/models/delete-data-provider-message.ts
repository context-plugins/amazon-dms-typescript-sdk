import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteDataProviderMessage = {
  /** The identifier of the data provider to delete. */
  dataProviderIdentifier: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDataProviderMessageSchema: Schema<DeleteDataProviderMessage> =
  s.object<DeleteDataProviderMessage>(
    {
      dataProviderIdentifier: s.string(),
      _keysMap: {
        dataProviderIdentifier: "DataProviderIdentifier",
      },
    },
    { additionalProperties: s.json() },
  );
