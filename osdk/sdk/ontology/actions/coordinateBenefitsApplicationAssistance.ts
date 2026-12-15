import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace coordinateBenefitsApplicationAssistance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    applicationType: {
      displayName: 'ApplicationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    coordinatorNotes: {
      displayName: 'CoordinatorNotes';
      multiplicity: false;
      nullable: true;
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
    isEligibilityDetermined: {
      displayName: 'IsEligibilityDetermined';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    submissionTimestamp: {
      displayName: 'SubmissionTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    trackingStatus: {
      displayName: 'TrackingStatus';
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
   * Tracks a welfare or benefits application for the case; coordination and tracking only, never eligibility.
   */
  export interface Params {
    readonly applicationType: ActionParam.PrimitiveType<'string'>;

    readonly coordinatorNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEligibilityDetermined?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly submissionTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly trackingStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Tracks a welfare or benefits application for the case; coordination and tracking only, never eligibility.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: coordinateBenefitsApplicationAssistance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<coordinateBenefitsApplicationAssistance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Tracks a welfare or benefits application for the case; coordination and tracking only, never eligibility.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} applicationType
 * @param {ActionParam.PrimitiveType<"string">} [coordinatorNotes]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEligibilityDetermined]
 * @param {ActionParam.PrimitiveType<"timestamp">} submissionTimestamp
 * @param {ActionParam.PrimitiveType<"string">} trackingStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface coordinateBenefitsApplicationAssistance extends ActionDefinition<coordinateBenefitsApplicationAssistance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'coordinateBenefitsApplicationAssistance';
    description: 'Tracks a welfare or benefits application for the case; coordination and tracking only, never eligibility.';
    displayName: 'Coordinate Benefits Application Assistance';
    modifiedEntities: {
      BenefitApplication: {
        created: true;
        modified: false;
      };
    };
    parameters: coordinateBenefitsApplicationAssistance.ParamsDefinition;
    rid: 'ri.action.coordinate-benefits-application-assistance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'coordinate-benefits-application-assistance';

    signatures: coordinateBenefitsApplicationAssistance.Signatures;
  };
  apiName: 'coordinateBenefitsApplicationAssistance';
  type: 'action';
  unsanitizedApiName: 'coordinate-benefits-application-assistance';
  osdkMetadata: typeof $osdkMetadata;
}

export const coordinateBenefitsApplicationAssistance: coordinateBenefitsApplicationAssistance = {
  apiName: 'coordinateBenefitsApplicationAssistance',
  type: 'action',
  unsanitizedApiName: 'coordinate-benefits-application-assistance',
  osdkMetadata: $osdkMetadata,
};
