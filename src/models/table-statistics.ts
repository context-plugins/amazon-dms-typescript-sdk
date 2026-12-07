import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TableStatistics = {
  /** The schema name. */
  schemaName?: string;
  /** The name of the table. */
  tableName?: string;
  /** The number of insert actions performed on a table. */
  inserts?: number;
  /** The number of delete actions performed on a table. */
  deletes?: number;
  /** The number of update actions performed on a table. */
  updates?: number;
  /** The data definition language (DDL) used to build and modify the structure of your tables. */
  ddls?: number;
  /** The number of insert actions applied on a target table. */
  appliedInserts?: number;
  /** The number of delete actions applied on a target table. */
  appliedDeletes?: number;
  /** The number of update actions applied on a target table. */
  appliedUpdates?: number;
  /**
   * The number of data definition language (DDL) statements used to build and modify the structure
   * of your tables applied on the target.
   */
  appliedDdls?: number;
  /** The number of rows added during the full load operation. */
  fullLoadRows?: number;
  /**
   * The number of rows that failed conditional checks during the full load operation (valid only
   * for migrations where DynamoDB is the target).
   */
  fullLoadCondtnlChkFailedRows?: number;
  /**
   * The number of rows that failed to load during the full load operation (valid only for
   * migrations where DynamoDB is the target).
   */
  fullLoadErrorRows?: number;
  /** The time when the full load operation started. */
  fullLoadStartTime?: Date;
  /** The time when the full load operation completed. */
  fullLoadEndTime?: Date;
  /**
   * A value that indicates if the table was reloaded (true) or loaded as part of a new full load
   * operation (false).
   */
  fullLoadReloaded?: boolean;
  /** The last time a table was updated. */
  lastUpdateTime?: Date;
  /**
   * The state of the tables described. Valid states: Table does not exist | Before load | Full load
   * | Table completed | Table cancelled | Table error | Table is being reloaded
   */
  tableState?: string;
  /** The number of records that have yet to be validated. */
  validationPendingRecords?: number;
  /** The number of records that failed validation. */
  validationFailedRecords?: number;
  /** The number of records that couldn't be validated. */
  validationSuspendedRecords?: number;
  /**
   * The validation state of the table. This parameter can have the following values: Not enabled –
   * Validation isn't enabled for the table in the migration task. Pending records – Some records in
   * the table are waiting for validation. Mismatched records – Some records in the table don't
   * match between the source and target. Suspended records – Some records in the table couldn't be
   * validated. No primary key –The table couldn't be validated because it has no primary key. Table
   * error – The table wasn't validated because it's in an error state and some data wasn't
   * migrated. Validated – All rows in the ta
   */
  validationState?: string;
  /** Additional details about the state of validation. */
  validationStateDetails?: string;
  /**
   * Records the current state of table resynchronization in the migration task. This parameter can
   * have the following values: Not enabled – Resync is not enabled for the table in the migration
   * task. Pending – The tables are waiting for resync. In progress – Resync in progress for some
   * records in the table. No primary key – The table could not be resynced because it has no
   * primary key. Last resync at: date/time – Resync session is finished at time. Time provided in
   * UTC format.
   */
  resyncState?: string;
  /**
   * Records the total number of mismatched data rows where the system attempted to apply fixes in
   * the target database.
   */
  resyncRowsAttempted?: number;
  /**
   * Records the total number of mismatched data rows where fixes were successfully applied in the
   * target database.
   */
  resyncRowsSucceeded?: number;
  /**
   * Records the total number of mismatched data rows where fix attempts failed in the target
   * database.
   */
  resyncRowsFailed?: number;
  /**
   * Calculates the percentage of failed validations that were successfully resynced to the system.
   */
  resyncProgress?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tableStatisticsSchema: Schema<TableStatistics> = s.object<TableStatistics>(
  {
    schemaName: s.optional(s.string()),
    tableName: s.optional(s.string()),
    inserts: s.optional(s.int()),
    deletes: s.optional(s.int()),
    updates: s.optional(s.int()),
    ddls: s.optional(s.int()),
    appliedInserts: s.optional(s.int()),
    appliedDeletes: s.optional(s.int()),
    appliedUpdates: s.optional(s.int()),
    appliedDdls: s.optional(s.int()),
    fullLoadRows: s.optional(s.int()),
    fullLoadCondtnlChkFailedRows: s.optional(s.int()),
    fullLoadErrorRows: s.optional(s.int()),
    fullLoadStartTime: s.optional(s.dateTime()),
    fullLoadEndTime: s.optional(s.dateTime()),
    fullLoadReloaded: s.optional(s.boolean()),
    lastUpdateTime: s.optional(s.dateTime()),
    tableState: s.optional(s.string()),
    validationPendingRecords: s.optional(s.int()),
    validationFailedRecords: s.optional(s.int()),
    validationSuspendedRecords: s.optional(s.int()),
    validationState: s.optional(s.string()),
    validationStateDetails: s.optional(s.string()),
    resyncState: s.optional(s.string()),
    resyncRowsAttempted: s.optional(s.int()),
    resyncRowsSucceeded: s.optional(s.int()),
    resyncRowsFailed: s.optional(s.int()),
    resyncProgress: s.optional(s.float64()),
    _keysMap: {
      schemaName: "SchemaName",
      tableName: "TableName",
      inserts: "Inserts",
      deletes: "Deletes",
      updates: "Updates",
      ddls: "Ddls",
      appliedInserts: "AppliedInserts",
      appliedDeletes: "AppliedDeletes",
      appliedUpdates: "AppliedUpdates",
      appliedDdls: "AppliedDdls",
      fullLoadRows: "FullLoadRows",
      fullLoadCondtnlChkFailedRows: "FullLoadCondtnlChkFailedRows",
      fullLoadErrorRows: "FullLoadErrorRows",
      fullLoadStartTime: "FullLoadStartTime",
      fullLoadEndTime: "FullLoadEndTime",
      fullLoadReloaded: "FullLoadReloaded",
      lastUpdateTime: "LastUpdateTime",
      tableState: "TableState",
      validationPendingRecords: "ValidationPendingRecords",
      validationFailedRecords: "ValidationFailedRecords",
      validationSuspendedRecords: "ValidationSuspendedRecords",
      validationState: "ValidationState",
      validationStateDetails: "ValidationStateDetails",
      resyncState: "ResyncState",
      resyncRowsAttempted: "ResyncRowsAttempted",
      resyncRowsSucceeded: "ResyncRowsSucceeded",
      resyncRowsFailed: "ResyncRowsFailed",
      resyncProgress: "ResyncProgress",
    },
  },
  { additionalProperties: s.json() },
);
