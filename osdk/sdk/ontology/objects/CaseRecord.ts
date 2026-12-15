import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ReferralRequest } from './ReferralRequest.js';
import type { BenefitApplication } from './BenefitApplication.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace CaseRecord {
  export type PropertyKeys =
    | 'caseTitle'
    | 'contactNotes'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'lastContactTimestamp'
    | 'referralCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly benefitApplications: BenefitApplication.ObjectSet;
    readonly ledgerEntries: AuditLedgerEntry.ObjectSet;
    readonly referralRequests: ReferralRequest.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CaseTitle'
     */
    readonly caseTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ContactNotes'
     */
    readonly contactNotes: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastContactTimestamp'
     */
    readonly lastContactTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReferralCount'
     */
    readonly referralCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CaseRecord, CaseRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CaseRecord.Props = keyof CaseRecord.Props,
  > = $Osdk.Instance<CaseRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CaseRecord.Props = keyof CaseRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CaseRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CaseRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CaseRecord.ObjectSet;
    props: CaseRecord.Props;
    linksType: CaseRecord.Links;
    strictProps: CaseRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'CaseRecord';
    description: 'A non-residential social work case tracked by the coordinator, containing contact notes and referral history.';
    displayName: 'Case Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      benefitApplications: $ObjectMetadata.Link<BenefitApplication, true>;
      ledgerEntries: $ObjectMetadata.Link<AuditLedgerEntry, true>;
      referralRequests: $ObjectMetadata.Link<ReferralRequest, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CaseTitle'
       */
      caseTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContactNotes'
       */
      contactNotes: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastContactTimestamp'
       */
      lastContactTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReferralCount'
       */
      referralCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.CaseRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const CaseRecord = {
  type: 'object',
  apiName: 'CaseRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CaseRecord',
  },
} satisfies CaseRecord & { internalDoNotUseMetadata: { rid: string } } as CaseRecord;
