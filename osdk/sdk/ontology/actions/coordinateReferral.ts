import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace coordinateReferral {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdTimestamp: {
      displayName: 'CreatedTimestamp';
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
    isSafetyFlagged: {
      displayName: 'IsSafetyFlagged';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    referralStatus: {
      displayName: 'ReferralStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetService: {
      displayName: 'TargetService';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Initiates or updates an external service referral coordination record; coordination only, never actuates.
   */
  export interface Params {
    readonly confidenceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSafetyFlagged?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly referralStatus: ActionParam.PrimitiveType<'string'>;

    readonly targetService: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates or updates an external service referral coordination record; coordination only, never actuates.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: coordinateReferral.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<coordinateReferral.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates or updates an external service referral coordination record; coordination only, never actuates.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [confidenceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSafetyFlagged]
 * @param {ActionParam.PrimitiveType<"string">} referralStatus
 * @param {ActionParam.PrimitiveType<"string">} targetService
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface coordinateReferral extends ActionDefinition<coordinateReferral.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'coordinateReferral';
    description: 'Initiates or updates an external service referral coordination record; coordination only, never actuates.';
    displayName: 'Coordinate Referral';
    modifiedEntities: {
      ReferralRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: coordinateReferral.ParamsDefinition;
    rid: 'ri.action.coordinate-referral';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'coordinate-referral';

    signatures: coordinateReferral.Signatures;
  };
  apiName: 'coordinateReferral';
  type: 'action';
  unsanitizedApiName: 'coordinate-referral';
  osdkMetadata: typeof $osdkMetadata;
}

export const coordinateReferral: coordinateReferral = {
  apiName: 'coordinateReferral',
  type: 'action',
  unsanitizedApiName: 'coordinate-referral',
  osdkMetadata: $osdkMetadata,
};
