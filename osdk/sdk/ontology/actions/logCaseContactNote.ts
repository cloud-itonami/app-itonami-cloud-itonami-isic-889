import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logCaseContactNote {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    caseTitle: {
      displayName: 'CaseTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    contactNotes: {
      displayName: 'ContactNotes';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastContactTimestamp: {
      displayName: 'LastContactTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    referralCount: {
      displayName: 'ReferralCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Appends a routine case-contact note to the specified case record, updating the last contact timestamp.
   */
  export interface Params {
    readonly caseTitle: ActionParam.PrimitiveType<'string'>;

    readonly contactNotes: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastContactTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly referralCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends a routine case-contact note to the specified case record, updating the last contact timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logCaseContactNote.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logCaseContactNote.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends a routine case-contact note to the specified case record, updating the last contact timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} caseTitle
 * @param {ActionParam.PrimitiveType<"string">} contactNotes
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastContactTimestamp
 * @param {ActionParam.PrimitiveType<"integer">} [referralCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logCaseContactNote extends ActionDefinition<logCaseContactNote.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logCaseContactNote';
    description: 'Appends a routine case-contact note to the specified case record, updating the last contact timestamp.';
    displayName: 'Log Case Contact Note';
    modifiedEntities: {
      CaseRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logCaseContactNote.ParamsDefinition;
    rid: 'ri.action.log-case-contact-note';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-case-contact-note';

    signatures: logCaseContactNote.Signatures;
  };
  apiName: 'logCaseContactNote';
  type: 'action';
  unsanitizedApiName: 'log-case-contact-note';
  osdkMetadata: typeof $osdkMetadata;
}

export const logCaseContactNote: logCaseContactNote = {
  apiName: 'logCaseContactNote',
  type: 'action',
  unsanitizedApiName: 'log-case-contact-note',
  osdkMetadata: $osdkMetadata,
};
