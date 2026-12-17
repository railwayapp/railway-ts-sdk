import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  BigInt: { input: string; output: string; }
  CanvasConfig: { input: any; output: any; }
  DateTime: { input: string; output: string; }
  DeploymentDiagnosis: { input: any; output: any; }
  DeploymentMeta: { input: any; output: any; }
  DisplayConfig: { input: any; output: any; }
  EnvironmentConfig: { input: any; output: any; }
  EnvironmentVariables: { input: any; output: any; }
  JSON: { input: unknown; output: unknown; }
  NotificationChannelConfig: { input: any; output: any; }
  NotificationPayload: { input: any; output: any; }
  RailpackInfo: { input: any; output: any; }
  SerializedTemplateConfig: { input: any; output: any; }
  ServiceInstanceLimit: { input: any; output: any; }
  SkippedResourceIds: { input: any; output: any; }
  SpendCommitmentFeatureId: { input: any; output: any; }
  SubscriptionPlanLimit: { input: any; output: any; }
  SupportHealthMetrics: { input: any; output: any; }
  TemplateConfig: { input: any; output: any; }
  TemplateMetadata: { input: any; output: any; }
  TemplateServiceConfig: { input: any; output: any; }
  TemplateVolume: { input: any; output: any; }
  Upload: { input: any; output: any; }
};

export type AccessGroup = Node & {
  __typename?: 'AccessGroup';
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  members: AccessGroupMembersConnection;
  name: Scalars['String']['output'];
  projects: AccessGroupProjectsConnection;
  role: ProjectRole;
  source: AccessGroupSource;
  updatedAt: Scalars['DateTime']['output'];
  workspace: Workspace;
  workspaceId: Scalars['String']['output'];
};


export type AccessGroupMembersArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type AccessGroupProjectsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};

export type AccessGroupCreateInput = {
  name: Scalars['String']['input'];
  role: ProjectRole;
  workspaceId: Scalars['String']['input'];
};

export type AccessGroupMember = Node & {
  __typename?: 'AccessGroupMember';
  accessGroup: AccessGroup;
  accessGroupId: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  updatedAt: Scalars['DateTime']['output'];
  user: UserSummary;
  userId: Scalars['String']['output'];
};

export type AccessGroupMemberInput = {
  accessGroupId: Scalars['String']['input'];
  userId: Scalars['String']['input'];
};

export type AccessGroupMembersConnection = {
  __typename?: 'AccessGroupMembersConnection';
  edges: Array<AccessGroupMembersConnectionEdge>;
  pageInfo: PageInfo;
};

export type AccessGroupMembersConnectionEdge = {
  __typename?: 'AccessGroupMembersConnectionEdge';
  cursor: Scalars['String']['output'];
  node: AccessGroupMember;
};

export type AccessGroupProject = Node & {
  __typename?: 'AccessGroupProject';
  accessGroup: AccessGroup;
  accessGroupId: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  project: Project;
  projectId: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export type AccessGroupProjectInput = {
  accessGroupId: Scalars['String']['input'];
  projectId: Scalars['String']['input'];
};

export type AccessGroupProjectsConnection = {
  __typename?: 'AccessGroupProjectsConnection';
  edges: Array<AccessGroupProjectsConnectionEdge>;
  pageInfo: PageInfo;
};

export type AccessGroupProjectsConnectionEdge = {
  __typename?: 'AccessGroupProjectsConnectionEdge';
  cursor: Scalars['String']['output'];
  node: AccessGroupProject;
};

export type AccessGroupSource =
  | 'MANUAL';

export type AccessGroupUpdateInput = {
  name?: InputMaybe<Scalars['String']['input']>;
  role?: InputMaybe<ProjectRole>;
};

export type AccessRule = {
  __typename?: 'AccessRule';
  disallowed?: Maybe<Scalars['String']['output']>;
};

export type ActiveFeatureFlag =
  | 'AGENT_BYOK'
  | 'AGENT_BYOK_FIREWORKS'
  | 'AGENT_FORKS_V2'
  | 'AGENT_IAC_BACKBONE'
  | 'AUTOMATION_TEMPLATES'
  | 'CLEARANCE'
  | 'CLOUD_AGENT_BUILDER'
  | 'CLOUD_AGENT_ROOTFS_SIZE'
  | 'CONNECTOR_TUNNELS'
  | 'CS_MCP_EXPRESS'
  | 'MAGIC_CONFIG'
  | 'PRIORITY_BOARDING'
  | 'RAILQL'
  | 'RAILWAY_AGENT_DASHBOARD'
  | 'RAILWAY_AUTOMATIONS'
  | 'TRACING'
  | 'VERIFIERS'
  | 'VM_STORAGE_TRACES';

export type ActivePlatformFlag =
  | 'ACTIVITY_FEED_FILTERS_KILLSWITCH'
  | 'AGENT_BOOTSTRAPS_KILLSWITCH'
  | 'AGENT_BYOK_KILLSWITCH'
  | 'AGENT_CACHE_TOKEN_BILLING'
  | 'AGENT_DASHBOARD_NEW_ACCOUNTS'
  | 'AGENT_USAGE_CH_INGEST'
  | 'AI_GATEWAY_AGENTS'
  | 'ALERT_SUS_USERS_CRON_KILLSWITCH'
  | 'AUTOMATION_PR_TRIGGER_WEBHOOK'
  | 'BUILD_DEPLOY_QUEUE_V2'
  | 'CAC_T0_KILLSWITCH'
  | 'CANVAS_CROSS_ENV_GUARD_ENFORCE'
  | 'CLICKHOUSE_WORKSPACE_LIMIT_ENFORCE'
  | 'CS_MCP'
  | 'CS_MCP_EXPRESS'
  | 'CTRD_IMAGE_STORE_ROLLOUT'
  | 'DEFAULT_USAGE_ALERTS'
  | 'DEK_REGISTRY_CACHE'
  | 'DEK_REGISTRY_RECORD_ON_MISS'
  | 'DEMO_PERCENTAGE_ROLLOUT'
  | 'DEPLOYMENT_ARCHIVE_PRODUCE'
  | 'DEPLOYMENT_DIAGNOSIS_KILLSWITCH'
  | 'DEPLOYMENT_RETENTION_ARCHIVE'
  | 'DEPLOYMENT_RETENTION_SEED'
  | 'DEPLOY_SUPERSEDE_ON_PUSH'
  | 'DEV_STUDIO'
  | 'DEV_STUDIO_ANON_PROVISIONS'
  | 'DOMAIN_RECONCILE_KILLSWITCH'
  | 'EMAIL_FORWARDING_KILLSWITCH'
  | 'EMAIL_LOGIN_UNANSWERED_PAUSE'
  | 'ENVIRONMENT_PATCH_ARCHIVE_PRODUCE'
  | 'ENVIRONMENT_PATCH_ARCHIVE_READ'
  | 'ENVIRONMENT_PATCH_ARCHIVE_READ_SIMULATE'
  | 'ENVIRONMENT_PATCH_PRUNE'
  | 'GEMINI_DECISIONS_ROLLOUT'
  | 'INBOUND_HOOKS_RECEIVER'
  | 'KAFKA_EPHEMERAL_ENVIRONMENT_UPDATES'
  | 'LIVENESS_DEFAULT_ON'
  | 'LOGS_LONG_WINDOW_CHUNKING'
  | 'MANAGED_VOLUME_MIGRATION_KILLSWITCH'
  | 'MCP_OAUTH_AUDIENCE_ENFORCE'
  | 'MCP_OAUTH_CIMD'
  | 'MCP_OAUTH_SCOPE_CHALLENGES'
  | 'MCP_OAUTH_TOKEN_ROUTE_FENCE'
  | 'NEW_PROJECT_PAGE'
  | 'NEW_STRIPE_WEBHOOK_VERSION_ROLLOUT'
  | 'NUDGES'
  | 'NUDGE_BACKUP_SCHEDULE_MISSING'
  | 'NUDGE_CONNECTOR_NEEDS_ATTENTION'
  | 'NUDGE_FIRST_DEPLOY_FAILED'
  | 'NUDGE_PUBLIC_DB_URL_WITHIN_PROJECT'
  | 'NUDGE_RESUBSCRIBE_AFTER_DEAD_INVOICE'
  | 'NUDGE_UPGRADE_TO_PRO'
  | 'OAUTH_DCR_KILLSWITCH'
  | 'PRE_DEPLOY_TIMEOUT_KILLSWITCH'
  | 'PROJECT_HISTORY_DUAL_WRITE'
  | 'RADAR_DNS_ANON_ENFORCEMENT'
  | 'RADAR_HTTP_PATTERN_DETECTION'
  | 'RADAR_SIGNUP_ENFORCE'
  | 'RAILQL_GET_LOGS_NUDGE'
  | 'RAILQL_HIDE_OLD_MCP_TOOLS'
  | 'RAILQL_ROLLOUT'
  | 'RBS_FREE_PLAN_DEFAULT'
  | 'RBS_HOBBY_PLAN_DEFAULT'
  | 'RBS_PRO_PLAN_DEFAULT'
  | 'RELAY_SPEND_RESERVATION_KILLSWITCH'
  | 'RESTRICTED_SOURCE_REUSE_ENFORCE'
  | 'RESTRICTED_WORKSPACE_API_ENFORCE'
  | 'RESTRICTION_ABUSE_QUEUE'
  | 'SECRETS_SHADOW_COMPARE_SAMPLE'
  | 'SECRET_SCANNING_EMAIL'
  | 'SECRET_SCANNING_REVOKE'
  | 'SERVICEINSTANCE_DATALOADER_FOR_STATIC_URL'
  | 'SPLIT_USAGE_QUERIES'
  | 'SSH_ANON_PROVISIONING'
  | 'SSH_ANON_REFUSE_NO_PTY'
  | 'SSH_ANON_REFUSE_ZERO_SIZE_PTY'
  | 'SSH_TRIAL_GUEST_IDLE_SLEEP'
  | 'STRIPE_INTERACTIVE_SUBSCRIPTION_ON_SESSION'
  | 'STRIPE_METERS_NEW_ACCOUNTS'
  | 'STRIPE_METERS_SHADOW_ENABLED'
  | 'STRIPE_WEBHOOK_DISPUTE_CANCELLATION'
  | 'TRIAL_RELAY_MODEL_ALLOWLIST_KILLSWITCH'
  | 'UPDATED_VM_QUERIES'
  | 'USAGE_SETTLED_DAY_CACHE'
  | 'VERIFIERS'
  | 'VM_COUPON_MIGRATION'
  | 'VM_ROLLOUT_EVACUATE'
  | 'VM_ROLLOUT_PAUSE'
  | 'VM_USAGE_CH_INGEST'
  | 'WORKSPACE_MCP_KILLSWITCH'
  | 'X_AGENT_BUILDS';

export type ActiveProjectFeatureFlag =
  | 'BUCKET_FORKS'
  | 'INBOUND_HOOKS'
  | 'LEGACY_CONFIG_AS_CODE'
  | 'OTEL_METRICS'
  | 'PLACEHOLDER'
  | 'RBS_VOLUMES'
  | 'TRACING_AUTO_INSTRUMENTATION'
  | 'VERIFIERS'
  | 'VM_CONFORMANCE_PROJECT';

export type ActiveServiceFeatureFlag =
  | 'COPY_VOLUME_TO_ENVIRONMENT'
  | 'LIVENESS_CHECKS'
  | 'PLACEHOLDER'
  | 'SKIPPED_BUILDS'
  | 'USE_DEPLOYMENT_VMS'
  | 'VM_CONFORMANCE_SERVICE';

export type AdoptionInfo = Node & {
  __typename?: 'AdoptionInfo';
  adoptionLevel?: Maybe<Scalars['Float']['output']>;
  createdAt: Scalars['DateTime']['output'];
  deltaLevel?: Maybe<Scalars['Float']['output']>;
  id: Scalars['ID']['output'];
  matchedIcpEmail?: Maybe<Scalars['String']['output']>;
  monthlyEstimatedUsage?: Maybe<Scalars['Float']['output']>;
  numConfigFile: Scalars['Int']['output'];
  numCronSchedule: Scalars['Int']['output'];
  numDeploys: Scalars['Int']['output'];
  numEnvs: Scalars['Int']['output'];
  numFailedDeploys: Scalars['Int']['output'];
  numHealthcheck: Scalars['Int']['output'];
  numIconConfig: Scalars['Int']['output'];
  numRegion: Scalars['Int']['output'];
  numReplicas: Scalars['Int']['output'];
  numRootDirectory: Scalars['Int']['output'];
  numSeats: Scalars['Int']['output'];
  numServices: Scalars['Int']['output'];
  numVariables: Scalars['Int']['output'];
  numWatchPatterns: Scalars['Int']['output'];
  totalCores?: Maybe<Scalars['Float']['output']>;
  totalDisk?: Maybe<Scalars['Float']['output']>;
  totalNetwork?: Maybe<Scalars['Float']['output']>;
  updatedAt: Scalars['DateTime']['output'];
  workspace: Workspace;
};

export type AgentDashboardFeedbackInput = {
  /** The agent the problem was in. Linked only if it is the caller's own. */
  cloudAgentId?: InputMaybe<Scalars['String']['input']>;
  /** The error the person was shown. */
  error?: InputMaybe<Scalars['String']['input']>;
  /** What failed, as the dashboard said. */
  failure?: InputMaybe<Scalars['String']['input']>;
  /** problem: reported from something that failed, with what failed. leaving: sent while switching back to the classic dashboard, with why. */
  kind?: InputMaybe<AgentDashboardFeedbackKind>;
  message?: InputMaybe<Scalars['String']['input']>;
  path?: InputMaybe<Scalars['String']['input']>;
  /** With kind leaving: why the person switched back. */
  reasons?: InputMaybe<Array<AgentDashboardLeaveReason>>;
  replayUrl?: InputMaybe<Scalars['String']['input']>;
  runId?: InputMaybe<Scalars['String']['input']>;
  sentiment?: InputMaybe<AgentDashboardFeedbackSentiment>;
  userAgent?: InputMaybe<Scalars['String']['input']>;
};

export type AgentDashboardFeedbackKind =
  | 'feedback'
  | 'leaving'
  | 'problem';

export type AgentDashboardFeedbackSentiment =
  | 'negative'
  | 'neutral'
  | 'positive';

export type AgentDashboardLeaveReason =
  | 'hardToFind'
  | 'justLooking'
  | 'missingFeature'
  | 'prefersClassic'
  | 'slowOrBuggy';

export type AgentUsageLimitSetInput = {
  hardLimitCents: Scalars['Int']['input'];
  softLimitCents?: InputMaybe<Scalars['Int']['input']>;
  workspaceId: Scalars['String']['input'];
};

export type AgentUsageSummary = {
  __typename?: 'AgentUsageSummary';
  billingPeriodEnd: Scalars['DateTime']['output'];
  hardLimitCents?: Maybe<Scalars['Int']['output']>;
  hasCustomHardLimit?: Maybe<Scalars['Boolean']['output']>;
  softLimitCents?: Maybe<Scalars['Int']['output']>;
  totalUsedCents: Scalars['Int']['output'];
  usageRemaining?: Maybe<Scalars['Float']['output']>;
};

/** The aggregated usage of a single measurement. */
export type AggregatedUsage = {
  __typename?: 'AggregatedUsage';
  /** The measurement that was aggregated. */
  measurement: MetricMeasurement;
  /** The tags that were used to group the metric. Only the tags that were used in the `groupBy` will be present. */
  tags: MetricTags;
  /** The aggregated value. */
  value: Scalars['Float']['output'];
};

export type AllDomains = {
  __typename?: 'AllDomains';
  customDomains: Array<CustomDomain>;
  serviceDomains: Array<ServiceDomain>;
};

export type ApiToken = Node & {
  __typename?: 'ApiToken';
  createdAt: Scalars['DateTime']['output'];
  creator: UserSummary;
  displayToken: Scalars['String']['output'];
  expiresAt?: Maybe<Scalars['DateTime']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  workspaceId?: Maybe<Scalars['String']['output']>;
};

/** Information about the current API token and its accessible workspaces. */
export type ApiTokenContext = {
  __typename?: 'ApiTokenContext';
  /** Workspaces this subject can operate on via this token or session. */
  workspaces: Array<ApiTokenWorkspace>;
};

export type ApiTokenCreateInput = {
  name: Scalars['String']['input'];
  workspaceId?: InputMaybe<Scalars['String']['input']>;
};

export type ApiTokenRateLimit = {
  __typename?: 'ApiTokenRateLimit';
  remainingPoints: Scalars['Int']['output'];
  resetsAt: Scalars['String']['output'];
};

export type ApiTokenWorkspace = {
  __typename?: 'ApiTokenWorkspace';
  id: Scalars['String']['output'];
  name: Scalars['String']['output'];
};

export type AppliedByMember = {
  __typename?: 'AppliedByMember';
  avatar?: Maybe<Scalars['String']['output']>;
  email: Scalars['String']['output'];
  id: Scalars['String']['output'];
  name?: Maybe<Scalars['String']['output']>;
  username?: Maybe<Scalars['String']['output']>;
};

export type AuditLog = Node & {
  __typename?: 'AuditLog';
  context?: Maybe<Scalars['JSON']['output']>;
  createdAt: Scalars['DateTime']['output'];
  environment?: Maybe<Environment>;
  environmentId?: Maybe<Scalars['String']['output']>;
  eventType: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  payload?: Maybe<Scalars['JSON']['output']>;
  project?: Maybe<Project>;
  projectId?: Maybe<Scalars['String']['output']>;
  workspaceId?: Maybe<Scalars['String']['output']>;
};

export type AuditLogEventTypeInfo = {
  __typename?: 'AuditLogEventTypeInfo';
  description: Scalars['String']['output'];
  eventType: Scalars['String']['output'];
};

export type AuditLogFilterInput = {
  /** Filter events created on or before this date */
  endDate?: InputMaybe<Scalars['DateTime']['input']>;
  /** Filter events for a single environment */
  environmentId?: InputMaybe<Scalars['String']['input']>;
  /** List of event types to filter by */
  eventTypes?: InputMaybe<Array<Scalars['String']['input']>>;
  /** Filter events for a single project */
  projectId?: InputMaybe<Scalars['String']['input']>;
  /** Filter events created on or after this date */
  startDate?: InputMaybe<Scalars['DateTime']['input']>;
};

export type AutoUpdateScheduleWindowInput = {
  /** UTC weekday: 0 (Sunday) through 6 (Saturday) */
  day: Scalars['Int']['input'];
  /** UTC hour the window closes (exclusive), 1-24 */
  endHour: Scalars['Int']['input'];
  /** UTC hour the window opens (inclusive), 0-23 */
  startHour: Scalars['Int']['input'];
};

export type BaseEnvironmentOverrideInput = {
  baseEnvironmentOverrideId?: InputMaybe<Scalars['String']['input']>;
};

/** The billing period for a customers subscription. */
export type BillingPeriod = {
  __typename?: 'BillingPeriod';
  end: Scalars['DateTime']['output'];
  start: Scalars['DateTime']['output'];
};

export type BotScopeBindingInfo = {
  __typename?: 'BotScopeBindingInfo';
  canRemove: Scalars['Boolean']['output'];
  id: Scalars['String']['output'];
  platform: Scalars['String']['output'];
  scopeId: Scalars['String']['output'];
  scopeName?: Maybe<Scalars['String']['output']>;
  scopeType: Scalars['String']['output'];
  workspaceId: Scalars['String']['output'];
  workspaceName: Scalars['String']['output'];
};

export type Bucket = Node & {
  __typename?: 'Bucket';
  createdAt: Scalars['DateTime']['output'];
  deletedAt?: Maybe<Scalars['DateTime']['output']>;
  groupId?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  parentServiceId?: Maybe<Scalars['String']['output']>;
  project: Project;
  projectId: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export type BucketCreateInput = {
  /** [unimplemented] The environment to deploy the bucket instances into. If `null`, the bucket will not be deployed to any environment. `undefined` will deploy to all environments. */
  environmentId?: InputMaybe<Scalars['String']['input']>;
  /** The name of the bucket */
  name?: InputMaybe<Scalars['String']['input']>;
  /** The project to create the bucket in */
  projectId: Scalars['String']['input'];
};

export type BucketInstanceDetails = {
  __typename?: 'BucketInstanceDetails';
  /** True while every request to this bucket is refused because its workspace is suspended: a cancelled or unpaid subscription, a hard usage limit reached, or trial or plan credit used up. Null when it cannot be told. */
  isAccessSuspended?: Maybe<Scalars['Boolean']['output']>;
  objectCount: Scalars['BigInt']['output'];
  sizeBytes: Scalars['BigInt']['output'];
};

export type BucketS3CompatibleCredentials = {
  __typename?: 'BucketS3CompatibleCredentials';
  accessKeyId: Scalars['String']['output'];
  bucketName: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  endpoint: Scalars['String']['output'];
  region: Scalars['String']['output'];
  secretAccessKey: Scalars['String']['output'];
  urlStyle: Scalars['String']['output'];
};

export type BucketUpdateInput = {
  name: Scalars['String']['input'];
};

export type Builder =
  | 'HEROKU'
  | 'NIXPACKS'
  | 'PAKETO'
  | 'RAILPACK';

export type CdnProvider =
  | 'DETECTED_CDN_PROVIDER_CLOUDFLARE'
  | 'DETECTED_CDN_PROVIDER_UNSPECIFIED'
  | 'UNRECOGNIZED';

export type CanvasViewMergePreview = {
  __typename?: 'CanvasViewMergePreview';
  mutations: Array<Scalars['JSON']['output']>;
  state: Scalars['JSON']['output'];
};

/** The type of error that occurred during certificate issuance */
export type CertificateErrorType =
  | 'CERTIFICATE_ERROR_TYPE_AUTHORIZATION_FAILED'
  | 'CERTIFICATE_ERROR_TYPE_DNS_VALIDATION'
  | 'CERTIFICATE_ERROR_TYPE_INTERNAL'
  | 'CERTIFICATE_ERROR_TYPE_KEY_GENERATION'
  | 'CERTIFICATE_ERROR_TYPE_ORDER_CREATION'
  | 'CERTIFICATE_ERROR_TYPE_RATE_LIMIT'
  | 'CERTIFICATE_ERROR_TYPE_UNSPECIFIED'
  | 'UNRECOGNIZED';

export type CertificatePublicData = {
  __typename?: 'CertificatePublicData';
  domainNames: Array<Scalars['String']['output']>;
  expiresAt?: Maybe<Scalars['DateTime']['output']>;
  fingerprintSha256: Scalars['String']['output'];
  issuedAt?: Maybe<Scalars['DateTime']['output']>;
  keyType: KeyType;
};

export type CertificateStatus =
  | 'CERTIFICATE_STATUS_TYPE_ISSUE_FAILED'
  | 'CERTIFICATE_STATUS_TYPE_ISSUING'
  | 'CERTIFICATE_STATUS_TYPE_UNSPECIFIED'
  | 'CERTIFICATE_STATUS_TYPE_VALID'
  | 'CERTIFICATE_STATUS_TYPE_VALIDATING_OWNERSHIP'
  | 'UNRECOGNIZED';

export type CertificateStatusDetailed =
  | 'CERTIFICATE_STATUS_TYPE_DETAILED_CLEANING_UP'
  | 'CERTIFICATE_STATUS_TYPE_DETAILED_COMPLETE'
  | 'CERTIFICATE_STATUS_TYPE_DETAILED_CREATING_ORDER'
  | 'CERTIFICATE_STATUS_TYPE_DETAILED_DOWNLOADING_CERTIFICATE'
  | 'CERTIFICATE_STATUS_TYPE_DETAILED_FAILED'
  | 'CERTIFICATE_STATUS_TYPE_DETAILED_FETCHING_AUTHORIZATIONS'
  | 'CERTIFICATE_STATUS_TYPE_DETAILED_FINALIZING_ORDER'
  | 'CERTIFICATE_STATUS_TYPE_DETAILED_GENERATING_KEYS'
  | 'CERTIFICATE_STATUS_TYPE_DETAILED_INITIATING_CHALLENGES'
  | 'CERTIFICATE_STATUS_TYPE_DETAILED_POLLING_AUTHORIZATIONS'
  | 'CERTIFICATE_STATUS_TYPE_DETAILED_PRESENTING_CHALLENGES'
  | 'CERTIFICATE_STATUS_TYPE_DETAILED_UNSPECIFIED'
  | 'UNRECOGNIZED';

export type ChangeOperationResult = {
  __typename?: 'ChangeOperationResult';
  kind: Scalars['String']['output'];
  outputs?: Maybe<Scalars['JSON']['output']>;
  path?: Maybe<Scalars['String']['output']>;
  status: Scalars['String']['output'];
  summary?: Maybe<Scalars['String']['output']>;
};

export type ChangeSetApplyResult = {
  __typename?: 'ChangeSetApplyResult';
  changes: Array<ChangeOperationResult>;
  deploymentId?: Maybe<Scalars['String']['output']>;
  diagnostics: Scalars['JSON']['output'];
  id: Scalars['String']['output'];
  operationId?: Maybe<Scalars['String']['output']>;
  stagedPatchId?: Maybe<Scalars['String']['output']>;
  status: Scalars['String']['output'];
};

export type ChangeSetPreview = {
  __typename?: 'ChangeSetPreview';
  changeSet: Scalars['JSON']['output'];
  diagnostics: Scalars['JSON']['output'];
  effects: Scalars['JSON']['output'];
};

/** A published Railway product changelog entry. */
export type ChangelogEntry = {
  __typename?: 'ChangelogEntry';
  /** Full Markdown body of the changelog entry (populated on changelogEntry). */
  content?: Maybe<Scalars['String']['output']>;
  /** Short summary of the changelog entry. */
  description?: Maybe<Scalars['String']['output']>;
  /** Stable CMS ID for the changelog entry. */
  id: Scalars['String']['output'];
  /** Optional issue number for the changelog entry. */
  number?: Maybe<Scalars['String']['output']>;
  /** Optional preview image URL. */
  previewImageUrl?: Maybe<Scalars['String']['output']>;
  /** When the changelog entry was published. */
  publishedAt: Scalars['DateTime']['output'];
  /** URL slug of the changelog entry. */
  slug: Scalars['String']['output'];
  /** Title of the changelog entry. */
  title: Scalars['String']['output'];
  /** When the changelog entry was last updated. */
  updatedAt: Scalars['DateTime']['output'];
  /** Public URL of the changelog entry on railway.com. */
  url: Scalars['String']['output'];
};

/** A Railway Authentication machine token: gets non-human callers past the sign-in on a project's protected services. The token itself is only returned when it's created. */
export type ClearanceToken = {
  __typename?: 'ClearanceToken';
  createdAt: Scalars['DateTime']['output'];
  creator?: Maybe<ClearanceTokenCreator>;
  /** Null means every environment of the project. */
  environmentId?: Maybe<Scalars['String']['output']>;
  environmentName?: Maybe<Scalars['String']['output']>;
  expiresAt: Scalars['DateTime']['output'];
  id: Scalars['String']['output'];
  name: Scalars['String']['output'];
};

export type ClearanceTokenCreateInput = {
  /** Limit the token to one persistent environment. Omit for every environment, including PR environments made later. */
  environmentId?: InputMaybe<Scalars['String']['input']>;
  /** Days until the token expires: 1 to 365, default 90. */
  expiresInDays?: InputMaybe<Scalars['Int']['input']>;
  name: Scalars['String']['input'];
  projectId: Scalars['String']['input'];
};

export type ClearanceTokenCreatePayload = {
  __typename?: 'ClearanceTokenCreatePayload';
  clearanceToken: ClearanceToken;
  /** The token. Shown this once; it isn't stored. */
  token: Scalars['String']['output'];
};

export type ClearanceTokenCreator = {
  __typename?: 'ClearanceTokenCreator';
  avatar?: Maybe<Scalars['String']['output']>;
  email: Scalars['String']['output'];
  id: Scalars['String']['output'];
  name?: Maybe<Scalars['String']['output']>;
};

export type CliAuthEventTrackInput = {
  agentSessionId?: InputMaybe<Scalars['String']['input']>;
  arch?: InputMaybe<Scalars['String']['input']>;
  caller?: InputMaybe<Scalars['String']['input']>;
  cliVersion?: InputMaybe<Scalars['String']['input']>;
  errorMessage?: InputMaybe<Scalars['String']['input']>;
  installRequestId?: InputMaybe<Scalars['String']['input']>;
  isCi?: InputMaybe<Scalars['Boolean']['input']>;
  os?: InputMaybe<Scalars['String']['input']>;
  outcome: Scalars['String']['input'];
  sessionId?: InputMaybe<Scalars['String']['input']>;
  success: Scalars['Boolean']['input'];
  transport: Scalars['String']['input'];
  transportReason?: InputMaybe<Scalars['String']['input']>;
};

export type CliEventTrackInput = {
  agentSessionId?: InputMaybe<Scalars['String']['input']>;
  arch: Scalars['String']['input'];
  caller?: InputMaybe<Scalars['String']['input']>;
  cliVersion: Scalars['String']['input'];
  command: Scalars['String']['input'];
  durationMs: Scalars['Int']['input'];
  environmentId?: InputMaybe<Scalars['String']['input']>;
  errorClass?: InputMaybe<Scalars['String']['input']>;
  errorMessage?: InputMaybe<Scalars['String']['input']>;
  installRequestId?: InputMaybe<Scalars['String']['input']>;
  isCi: Scalars['Boolean']['input'];
  os: Scalars['String']['input'];
  projectId?: InputMaybe<Scalars['String']['input']>;
  serviceId?: InputMaybe<Scalars['String']['input']>;
  sessionId?: InputMaybe<Scalars['String']['input']>;
  subCommand?: InputMaybe<Scalars['String']['input']>;
  success: Scalars['Boolean']['input'];
  ttyStreams?: InputMaybe<Scalars['String']['input']>;
  workspaceId?: InputMaybe<Scalars['String']['input']>;
};

/** A persistent cloud agent for running coding harnesses. */
export type CloudAgent = {
  __typename?: 'CloudAgent';
  /** WebSocket endpoint of the in-VM harness gate, for the dashboard chat. Survives sleep: the domain is stable across sleep and wake. Prefers the machine observation; when that carries no gate domain it falls back to the domain network-cp actively serves, so an agent whose observation lagged still offers chat. Null on agents created before the gate existed, or asleep/absent machines. */
  agentWsUrl?: Maybe<Scalars['String']['output']>;
  /** When the agent was archived; null if it isn't. */
  archivedAt?: Maybe<Scalars['DateTime']['output']>;
  /** Target ID for console or command execution. Null while unavailable. */
  consoleTargetId?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['DateTime']['output'];
  /** The agent machine's public HTTP domain (port 8080) — the live preview. Prefers the observation (falling back to the first declared domain when 8080 was never requested); when the observation carries no domains it falls back to the domain network-cp actively serves on 8080, so a preview shows even when the observation lagged. Returns null while the machine sleeps. */
  domain?: Maybe<Scalars['String']['output']>;
  /** Every public domain on the agent's machine, one per port, in the order the machine declared them. */
  domains: Array<CloudAgentDomain>;
  environmentId: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  /** The agent machine's own public HTTP domain (port 8080), known whether or not the machine is up: the observed one, else derived from the machine's id as the orchestrator names it. A fork's is its own machine's, never the source's. Null without a machine. */
  previewDomain?: Maybe<Scalars['String']['output']>;
  /** Hostname on the environment's private network, e.g. <name>.railway.internal, reachable on any port from services in that environment. Null when the VM is isolated or its private endpoint isn't registered yet. */
  privateDomain?: Maybe<Scalars['String']['output']>;
  project: Project;
  projectId: Scalars['String']['output'];
  /** Region the agent's machine runs in. Null briefly after creation, before the machine has been placed. */
  region?: Maybe<Scalars['String']['output']>;
  /** Coding-agent sessions, one entry per session, newest first. Kept while the agent sleeps, so it still lists what it was doing. */
  sessions: Array<CloudAgentSnapshot>;
  /** Repo this agent's workspace was created from. Null for agents created without a source. */
  source?: Maybe<CloudAgentSource>;
  status: CloudAgentStatus;
  /** Where the agent's work stands: its most urgent session's status. Kept while the agent sleeps. */
  workStatus: CloudAgentWorkStatus;
};

/** What a BLOCKED session waits on: a tool call to approve, a question to answer, or a login or credential. */
export type CloudAgentBlockedKind =
  | 'AUTH'
  | 'PERMISSION'
  | 'QUESTION';

/** A checkpoint of a cloud agent's disk. */
export type CloudAgentCheckpoint = {
  __typename?: 'CloudAgentCheckpoint';
  createdAt: Scalars['DateTime']['output'];
  /** Set when the checkpoint boots only in this environment. Null boots anywhere in the project. */
  environmentId?: Maybe<Scalars['String']['output']>;
  /** Why the capture failed. */
  failureReason?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  name?: Maybe<Scalars['String']['output']>;
  projectId: Scalars['String']['output'];
  /** Region the checkpoint was captured in. */
  region: Scalars['String']['output'];
  status: CloudAgentCheckpointStatus;
};

/** Capture progress of a cloud agent checkpoint. */
export type CloudAgentCheckpointStatus =
  | 'FAILED'
  | 'IN_PROGRESS'
  | 'SUCCEEDED';

/** Opt-in public code endpoint, provisioned only when creating a cloud agent. */
export type CloudAgentCodeEndpointInput = {
  /** Target port. Defaults to 4096; must be 1024-65535, excluding 8080 and 8790. */
  port?: InputMaybe<Scalars['Int']['input']>;
};

export type CloudAgentCreateInput = {
  /** Create the cloud agent from an existing checkpoint. */
  cloudAgentCheckpointId?: InputMaybe<Scalars['String']['input']>;
  /** Provision a code-* domain. Omit to disable, including when restoring a checkpoint or bootstrap. */
  codeEndpoint?: InputMaybe<CloudAgentCodeEndpointInput>;
  environmentId: Scalars['String']['input'];
  name?: InputMaybe<Scalars['String']['input']>;
  /** Region to run the agent in, e.g. us-west2. Defaults to the checkpoint's region when booting from one, else the workspace's preferred region. */
  region?: InputMaybe<Scalars['String']['input']>;
  source?: InputMaybe<CloudAgentSourceInput>;
  variables?: InputMaybe<Scalars['JSON']['input']>;
};

export type CloudAgentDeployResult = {
  __typename?: 'CloudAgentDeployResult';
  deploymentId: Scalars['String']['output'];
  serviceId: Scalars['String']['output'];
};

/** One public domain on an agent's machine. */
export type CloudAgentDomain = {
  __typename?: 'CloudAgentDomain';
  /** Resolved FQDN. */
  domain: Scalars['String']['output'];
  /** Target port on the workload this domain routes to. */
  port: Scalars['Int']['output'];
  /** Label prefix the machine declared, e.g. app. */
  prefix: Scalars['String']['output'];
};

/** A chat client's timings for one flow (opening, resuming or starting a chat). Backboard emits only the flows, phases and tag values it defines. */
export type CloudAgentExperienceReportInput = {
  attempts: Scalars['Int']['input'];
  client: Scalars['String']['input'];
  cloudAgentId: Scalars['String']['input'];
  flow: Scalars['String']['input'];
  flowId: Scalars['String']['input'];
  outcome: Scalars['String']['input'];
  phases: Scalars['JSON']['input'];
  visible?: InputMaybe<Scalars['Boolean']['input']>;
  woke: Scalars['Boolean']['input'];
};

export type CloudAgentFeedbackInput = {
  activeTools: Array<Scalars['String']['input']>;
  agentVersion: Scalars['String']['input'];
  cloudAgentId: Scalars['String']['input'];
  description: Scalars['String']['input'];
  elapsedMs?: InputMaybe<Scalars['Float']['input']>;
  lastProgressAgeMs?: InputMaybe<Scalars['Float']['input']>;
  model: Scalars['String']['input'];
  reportId: Scalars['String']['input'];
  reportedAtMs: Scalars['Float']['input'];
  runId?: InputMaybe<Scalars['String']['input']>;
  runStartedAtMs?: InputMaybe<Scalars['Float']['input']>;
  sessionId: Scalars['String']['input'];
  sessionName?: InputMaybe<Scalars['String']['input']>;
  state: Scalars['String']['input'];
  steps: Scalars['Int']['input'];
  tuiVersion: Scalars['String']['input'];
};

/** Whether the agent's owner can make a GitHub write from the chat, and when not, what to fix on GitHub. */
export type CloudAgentGithubAccess = {
  __typename?: 'CloudAgentGithubAccess';
  /** create_repo | push | open_pr. */
  action: Scalars['String']['output'];
  /** For org_owner_required, what an owner is asked to do: install | add_repo | update_permissions | unsuspend | grant_push. */
  ask?: Maybe<Scalars['String']['output']>;
  /** The page on GitHub that fixes it, always on github.com. Null for github_not_linked (the dashboard's connect flow fixes it) and when only an owner's settings would. */
  fixUrl?: Maybe<Scalars['String']['output']>;
  /** Why not: github_not_linked | sso_required | app_not_installed | app_suspended | repo_not_granted | missing_permission | org_owner_required. Null when ok, or when GitHub refused for a reason none of these name. */
  kind?: Maybe<Scalars['String']['output']>;
  /** The owner's own GitHub login, when one is linked. */
  login?: Maybe<Scalars['String']['output']>;
  ok: Scalars['Boolean']['output'];
  /** The GitHub account the write targets. */
  owner?: Maybe<Scalars['String']['output']>;
  /** `owner/name`; null for a repository not created yet. */
  repo?: Maybe<Scalars['String']['output']>;
};

/** The name of one output of a chat: a turn that put something out, named once by what it did. */
export type CloudAgentOutputName = {
  __typename?: 'CloudAgentOutputName';
  name: Scalars['String']['output'];
  /** The key of the message that started the turn, as the agent's history gives it. */
  turnKey: Scalars['String']['output'];
};

export type CloudAgentRepository = {
  __typename?: 'CloudAgentRepository';
  path: Scalars['String']['output'];
  repo: Scalars['String']['output'];
};

export type CloudAgentScratchpadCreateInput = {
  agentDefinition?: InputMaybe<Scalars['String']['input']>;
  contextKeys?: InputMaybe<Array<Scalars['String']['input']>>;
  name?: InputMaybe<Scalars['String']['input']>;
  /** Without a name: the prompt to name the Scratchpad from. The create answers with a random name, and the project is renamed a moment later; the random name stays when none can be made. */
  namePrompt?: InputMaybe<Scalars['String']['input']>;
  source?: InputMaybe<CloudAgentSourceInput>;
  workspaceId: Scalars['String']['input'];
};

/** The state of one coding agent session in a cloud agent. */
export type CloudAgentSnapshot = {
  __typename?: 'CloudAgentSnapshot';
  harness: Scalars['String']['output'];
  lastEventKind: Scalars['String']['output'];
  /** The session's latest prompt, truncated for display. Null if none was reported or you can't manage this agent. */
  latestPrompt?: Maybe<Scalars['String']['output']>;
  /** The session's name: the title its owner set, else its first generated title, which later prompts don't change (title follows the latest prompt). Falls back to title. Null until either exists or if you can't manage this agent. */
  name?: Maybe<Scalars['String']['output']>;
  /** The session's first prompt, truncated for display. Null if none was reported or you can't manage this agent. */
  prompt?: Maybe<Scalars['String']['output']>;
  sessionId: Scalars['String']['output'];
  /** Durable console session name the harness ran inside. Null on older VMs that don't report it. */
  sessionName?: Maybe<Scalars['String']['output']>;
  /** One of: unknown, working, waiting, idle, failed, done. */
  state: Scalars['String']['output'];
  taskId?: Maybe<Scalars['String']['output']>;
  terminal: Scalars['Boolean']['output'];
  /** The session's generated title; fall back to latestPrompt, then prompt. Null until generated or if you can't manage this agent. */
  title?: Maybe<Scalars['String']['output']>;
  updatedAt: Scalars['String']['output'];
  /** Where this session's work stands. */
  workStatus: CloudAgentWorkStatus;
};

export type CloudAgentSnapshotInput = {
  harness: Scalars['String']['input'];
  lastEventKind: Scalars['String']['input'];
  latestPrompt?: InputMaybe<Scalars['String']['input']>;
  prompt?: InputMaybe<Scalars['String']['input']>;
  sessionId: Scalars['String']['input'];
  sessionName?: InputMaybe<Scalars['String']['input']>;
  state: Scalars['String']['input'];
  taskId?: InputMaybe<Scalars['String']['input']>;
  terminal: Scalars['Boolean']['input'];
  updatedAt: Scalars['String']['input'];
};

/** Workspace provenance: the GitHub repo cloned into the agent's workspace at create time. */
export type CloudAgentSource = {
  __typename?: 'CloudAgentSource';
  /** Requested ref; null = the repo's default branch. */
  branch?: Maybe<Scalars['String']['output']>;
  /** Selected checkout directory; null means /app. */
  dir?: Maybe<Scalars['String']['output']>;
  /** With status FAILED: why the repository isn't in the agent's workspace, and the next step, in words for the person and the agent. Null otherwise, and once the agent's git has reached the repository since (it cloned or fetched it itself). */
  failure?: Maybe<Scalars['String']['output']>;
  /** With failure: its cause, access | dns | timeout | other. access is fixed on GitHub (githubAccess says what to fix, when it could be told); the rest by asking the agent to clone it again. */
  failureKind?: Maybe<Scalars['String']['output']>;
  /** With failureKind access: what to fix on GitHub, as the owner's GitHub answered when the clone failed. The card re-checks it (cloudAgentGithubAccess, action CLONE). */
  githubAccess?: Maybe<CloudAgentGithubAccess>;
  /** owner/repo. */
  repo: Scalars['String']['output'];
  repos?: Maybe<Array<CloudAgentRepository>>;
  /** Service the repo was resolved from, when given. */
  serviceId?: Maybe<Scalars['String']['output']>;
  /** The services the task needs running in the agent's machine, and how their bring-up went. Null when none was asked for. */
  stack?: Maybe<CloudAgentStack>;
  /** Clone progress. Failed never blocks the agent; only CLONING should hold a launch. Null while a first Ship is creating the repository's service (its outcome is cloudAgentShipState). */
  status?: Maybe<CloudAgentSourceStatus>;
};

/** Repo to clone into the agent's workspace: exactly one of repo/serviceId. */
export type CloudAgentSourceInput = {
  /** Ref to check out; defaults to the repo's default branch. */
  branch?: InputMaybe<Scalars['String']['input']>;
  /** GitHub repo as owner/repo. */
  repo?: InputMaybe<Scalars['String']['input']>;
  /** Resolve the repo from this service's source. */
  serviceId?: InputMaybe<Scalars['String']['input']>;
};

export type CloudAgentSourceStatus =
  | 'CLONING'
  | 'FAILED'
  | 'READY';

/** The services a cloud agent's task needs running in its own machine, as picked from its first message, and how their bring-up with `railway stack` went. Names only. */
export type CloudAgentStack = {
  __typename?: 'CloudAgentStack';
  /** classifier | launched_from | nothing: what decided. */
  basis?: Maybe<Scalars['String']['output']>;
  /** Databases added because a running service reads them. */
  dependencies: Array<Scalars['String']['output']>;
  /** With FAILED: the services that did not come up. */
  failedServices?: Maybe<Array<Scalars['String']['output']>>;
  /** The environment's services that do not run here. */
  leftOut: Array<Scalars['String']['output']>;
  /** With FAILED: why, in a sentence for the person. */
  reason?: Maybe<Scalars['String']['output']>;
  /** The services the task needs, as picked. */
  services: Array<Scalars['String']['output']>;
  state: CloudAgentStackState;
  updatedAt: Scalars['DateTime']['output'];
  /** Why these services, in a short line for a person. */
  why?: Maybe<Scalars['String']['output']>;
};

/** Where a cloud agent's stack is: Jev still picking, nothing needed, handed to the engine, running, or failed. */
export type CloudAgentStackState =
  | 'ASSESSING'
  | 'FAILED'
  | 'NONE'
  | 'STARTING'
  | 'UP';

/** State reported by a cloud agent. */
export type CloudAgentStateReportInput = {
  agents: Array<CloudAgentSnapshotInput>;
  cloudAgentId: Scalars['String']['input'];
  reportedAt: Scalars['String']['input'];
};

/** The current lifecycle state of a cloud agent. */
export type CloudAgentStatus =
  | 'CRASHED'
  | 'DELETING'
  | 'FAILED'
  | 'RUNNING'
  | 'SLEEPING'
  | 'STARTING';

/** Task lifecycle and correlation. Read cloudAgentTask for the latest session response. */
export type CloudAgentTask = {
  __typename?: 'CloudAgentTask';
  /** Files the agent linked in this turn's result. */
  attachments: Array<CloudAgentTaskAttachment>;
  cloudAgentId?: Maybe<Scalars['ID']['output']>;
  completedAt?: Maybe<Scalars['DateTime']['output']>;
  createdAt: Scalars['DateTime']['output'];
  createdVia: CloudAgentTaskVia;
  error?: Maybe<Scalars['String']['output']>;
  externalRef?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  metadata?: Maybe<Scalars['JSON']['output']>;
  /** The model the turn ran on, once it was submitted. */
  model?: Maybe<Scalars['String']['output']>;
  promptPreview?: Maybe<Scalars['String']['output']>;
  reasoningEffort?: Maybe<Scalars['String']['output']>;
  requestedByUserId?: Maybe<Scalars['ID']['output']>;
  sessionId?: Maybe<Scalars['String']['output']>;
  startedAt?: Maybe<Scalars['DateTime']['output']>;
  status: CloudAgentTaskStatus;
  structuredOutput?: Maybe<Scalars['JSON']['output']>;
  /** The turn's closing text, once it has finished. */
  text?: Maybe<Scalars['String']['output']>;
};

/** A file the agent published and linked in its result. The URL rechecks access on every request and stays valid until expiresAt. */
export type CloudAgentTaskAttachment = {
  __typename?: 'CloudAgentTaskAttachment';
  bytes?: Maybe<Scalars['Int']['output']>;
  contentType: Scalars['String']['output'];
  expiresAt: Scalars['String']['output'];
  filename: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  url: Scalars['String']['output'];
};

export type CloudAgentTaskCancelResult = {
  __typename?: 'CloudAgentTaskCancelResult';
  /** The status when cancel was requested. Poll cloudAgentTask for the outcome. */
  status: CloudAgentTaskStatus;
  taskId: Scalars['ID']['output'];
};

export type CloudAgentTaskDispatchInput = {
  agentName?: InputMaybe<Scalars['String']['input']>;
  /** false refuses, with code AGENT_CREATE_REQUIRED, a task that would start a new agent, so you can ask before one is billed. Nothing is created or charged. Defaults to true. */
  allowCreate?: InputMaybe<Scalars['Boolean']['input']>;
  /** Explicit agent reuse. Omit all targets to create a fresh agent. */
  cloudAgentId?: InputMaybe<Scalars['String']['input']>;
  /** Up to 32 entries of {type, text?, ...scalar attributes} the model reads beside the prompt as background, not instructions: earlier messages, the page a user was on, a log excerpt. On a continued conversation, send only what is new since the last task: earlier turns are already in the session. */
  context?: InputMaybe<Scalars['JSON']['input']>;
  /** Your conversation's id (e.g. linear:DEMO-1). The first task starts an agent; later tasks with the same key continue its session, each waiting for the one before it to finish. Mutually exclusive with replyToTaskId and cloudAgentId/sessionId. */
  conversationKey?: InputMaybe<Scalars['String']['input']>;
  /** For chat clients: a prompt that starts a new conversation and asks for code to be written goes to the agent dashboard as a new run (its own build agent on the service's repository) instead, and the handle carries dashboardRunUrl. Questions and operations stay here. Needs the agent dashboard turned on; ignored for continued conversations and with outputSchema, webhookUrl, idempotencyKey or allowCreate false. */
  dashboardHandoff?: InputMaybe<Scalars['Boolean']['input']>;
  environmentId: Scalars['String']['input'];
  externalRef?: InputMaybe<Scalars['String']['input']>;
  idempotencyKey?: InputMaybe<Scalars['String']['input']>;
  /** Up to 4 images the model sees with the prompt (screenshots, mockups), 5 MiB in total. Kept as the agent's attachments. */
  images?: InputMaybe<Array<CloudAgentTaskImageInput>>;
  /** Whether someone will answer the agent. true: it may ask a question, which parks the task in AWAITING_INPUT until your next prompt on the conversation (delivered as the answer) or a respond. false: nobody will answer, so it decides or gives up with a reason. Omit for neither. Requires PROMPT mode. */
  interactive?: InputMaybe<Scalars['Boolean']['input']>;
  metadata?: InputMaybe<Scalars['JSON']['input']>;
  mode?: InputMaybe<CloudAgentTaskMode>;
  /** A model id from cloudAgentTaskModels. Applies when the task starts a conversation; a later turn may repeat it but not change it. Defaults to your agent model setting. */
  model?: InputMaybe<Scalars['String']['input']>;
  /** JSON Schema object for structured output; requires PROMPT mode. */
  outputSchema?: InputMaybe<Scalars['JSON']['input']>;
  projectId: Scalars['String']['input'];
  prompt: Scalars['String']['input'];
  /** One of the model's reasoningEfforts. May change between turns in PROMPT mode. */
  reasoningEffort?: InputMaybe<Scalars['String']['input']>;
  /** Continue this task's original agent/session. Mutually exclusive with cloudAgentId/sessionId. */
  replyToTaskId?: InputMaybe<Scalars['String']['input']>;
  /** Existing session to continue; requires cloudAgentId. */
  sessionId?: InputMaybe<Scalars['String']['input']>;
  source?: InputMaybe<CloudAgentSourceInput>;
  /** Also send task.progress callbacks, at most one per task every 15 seconds. */
  webhookProgress?: InputMaybe<Scalars['Boolean']['input']>;
  webhookSecret?: InputMaybe<Scalars['String']['input']>;
  webhookUrl?: InputMaybe<Scalars['String']['input']>;
};

export type CloudAgentTaskHandle = {
  __typename?: 'CloudAgentTaskHandle';
  cloudAgentId: Scalars['ID']['output'];
  /** Set when dashboardHandoff moved the prompt to the agent dashboard: the task is a new run there, not a turn on the agent asked for, and this is its link. Follow it there; its questions and approvals wait on the dashboard. */
  dashboardRunUrl?: Maybe<Scalars['String']['output']>;
  /** The prompt answered the agent's open question on this session instead of starting a turn; taskId is the task that asked. */
  deliveredAsReply: Scalars['Boolean']['output'];
  replayed: Scalars['Boolean']['output'];
  sessionId: Scalars['String']['output'];
  status: CloudAgentTaskStatus;
  taskId: Scalars['ID']['output'];
};

/** An image the model sees with the prompt: PNG, JPEG, or WebP. Send data or url, not both. */
export type CloudAgentTaskImageInput = {
  /** Base64 bytes, or a data: URL. Shares the request's 1 MB body limit; send larger images by url. */
  data?: InputMaybe<Scalars['String']['input']>;
  filename?: InputMaybe<Scalars['String']['input']>;
  /** Optional; checked against the bytes. */
  mediaType?: InputMaybe<Scalars['String']['input']>;
  /** A public HTTPS URL Railway fetches when the task is dispatched, up to 5 MiB. */
  url?: InputMaybe<Scalars['String']['input']>;
};

/** A question the task's run is waiting on: a tool approval or an MCP server's form. */
export type CloudAgentTaskInteraction = {
  __typename?: 'CloudAgentTaskInteraction';
  actions: Array<CloudAgentTaskInteractionAction>;
  expiresAt?: Maybe<Scalars['String']['output']>;
  /** Elicitation: the form fields to fill for ACCEPT. */
  fields?: Maybe<Scalars['JSON']['output']>;
  kind: Scalars['String']['output'];
  message?: Maybe<Scalars['String']['output']>;
  requestId: Scalars['ID']['output'];
  requestedAt?: Maybe<Scalars['String']['output']>;
  /** Elicitation: the MCP server asking. */
  server?: Maybe<Scalars['String']['output']>;
  /** Approval: a preview of the tool call's arguments. */
  summary?: Maybe<Scalars['JSON']['output']>;
  /** Approval: the tool waiting to run. */
  tool?: Maybe<Scalars['String']['output']>;
};

export type CloudAgentTaskInteractionAction =
  | 'ACCEPT'
  | 'ALLOW'
  /** Same as ALLOW. Accepted as an answer; never listed. */
  | 'APPROVE'
  | 'CANCEL'
  | 'DECLINE'
  | 'DENY';

export type CloudAgentTaskMode =
  | 'FOLLOW_UP'
  | 'PROMPT'
  | 'STEER';

export type CloudAgentTaskModel = {
  __typename?: 'CloudAgentTaskModel';
  displayName: Scalars['String']['output'];
  /** Pass as the dispatch's model. */
  id: Scalars['ID']['output'];
  /** A new conversation runs on it when the task names none. */
  isDefault: Scalars['Boolean']['output'];
  provider: Scalars['String']['output'];
  /** Empty when the model takes no reasoning effort. */
  reasoningEfforts: Array<Scalars['String']['output']>;
};

export type CloudAgentTaskModels = {
  __typename?: 'CloudAgentTaskModels';
  defaultModel: Scalars['String']['output'];
  defaultReasoningEffort?: Maybe<Scalars['String']['output']>;
  models: Array<CloudAgentTaskModel>;
};

export type CloudAgentTaskPage = {
  __typename?: 'CloudAgentTaskPage';
  nextCursor?: Maybe<Scalars['String']['output']>;
  tasks: Array<CloudAgentTask>;
};

export type CloudAgentTaskProgress = {
  __typename?: 'CloudAgentTaskProgress';
  attempt?: Maybe<Scalars['Int']['output']>;
  steps: Scalars['Int']['output'];
  todos?: Maybe<Scalars['JSON']['output']>;
  /** Tools running now, by name. */
  tools: Array<Scalars['String']['output']>;
  updatedAt: Scalars['String']['output'];
};

/** The agent's offer to publish its workspace as a GitHub repository and a Railway service, and how its publish went. */
export type CloudAgentTaskPublish = {
  __typename?: 'CloudAgentTaskPublish';
  error?: Maybe<Scalars['String']['output']>;
  /** With FAILED: a page on github.com that fixes it, when one does (the Railway GitHub app's installation or repository access, the account's email settings). Retrying won't help until it's fixed there. */
  fixUrl?: Maybe<Scalars['String']['output']>;
  /** The repository and service name the agent asked for; the agent's own name when absent. */
  name?: Maybe<Scalars['String']['output']>;
  /** Whether the repository is created private. */
  private: Scalars['Boolean']['output'];
  /** The repository, as owner/name, once published. */
  repo?: Maybe<Scalars['String']['output']>;
  serviceId?: Maybe<Scalars['ID']['output']>;
  serviceName?: Maybe<Scalars['String']['output']>;
  status: CloudAgentTaskPublishStatus;
};

export type CloudAgentTaskPublishStatus =
  /** The last publish failed; `error` says why. */
  | 'FAILED'
  /** The agent offered to publish its workspace and it hasn't been published since. Publish it with cloudAgentTaskPublish. */
  | 'OFFERED'
  /** Published: the repository exists and the service was created, and its first deploy started. */
  | 'PUBLISHED'
  /** A publish is running. */
  | 'PUBLISHING';

export type CloudAgentTaskRespondInput = {
  action: CloudAgentTaskInteractionAction;
  /** Who gave the answer, for the audit log (e.g. linear:<userId>). Not verified. */
  answeredBy?: InputMaybe<Scalars['String']['input']>;
  /** ACCEPT only: the form values, keyed by field name. */
  content?: InputMaybe<Scalars['JSON']['input']>;
  /** pendingInteractions[].requestId */
  requestId: Scalars['String']['input'];
  taskId: Scalars['String']['input'];
};

export type CloudAgentTaskRespondResult = {
  __typename?: 'CloudAgentTaskRespondResult';
  outcome: Scalars['String']['output'];
  taskId: Scalars['ID']['output'];
};

export type CloudAgentTaskResult = {
  __typename?: 'CloudAgentTaskResult';
  /** Files the agent linked in its result, once it ends. */
  attachments: Array<CloudAgentTaskAttachment>;
  cloudAgentId: Scalars['ID']['output'];
  completedAt?: Maybe<Scalars['String']['output']>;
  error?: Maybe<Scalars['String']['output']>;
  externalRef?: Maybe<Scalars['String']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  /** The model the turn ran on, once it was submitted. */
  model?: Maybe<Scalars['String']['output']>;
  /** Answer these with cloudAgentTaskRespond. */
  pendingInteractions: Array<CloudAgentTaskInteraction>;
  progress?: Maybe<CloudAgentTaskProgress>;
  /** The agent's offer to publish its workspace, made with its publish-workspace tool, and how the publish went. Null when it made none. */
  publish?: Maybe<CloudAgentTaskPublish>;
  reasoningEffort?: Maybe<Scalars['String']['output']>;
  sessionId: Scalars['String']['output'];
  sessionState?: Maybe<Scalars['String']['output']>;
  status: CloudAgentTaskStatus;
  structuredOutput?: Maybe<Scalars['JSON']['output']>;
  taskId: Scalars['ID']['output'];
  text?: Maybe<Scalars['String']['output']>;
};

export type CloudAgentTaskStatus =
  | 'AWAITING_INPUT'
  /** Stopped by cloudAgentTaskCancel. Terminal, like FAILED, and its error says so. */
  | 'CANCELLED'
  | 'COMPLETED'
  | 'FAILED'
  | 'PENDING'
  | 'RUNNING';

export type CloudAgentTaskVia =
  | 'API'
  | 'MCP';

/** Where a cloud agent's work stands, named after the OSC 7501 program-status states. */
export type CloudAgentWorkState =
  | 'BLOCKED'
  | 'DONE'
  | 'ERROR'
  | 'IDLE'
  | 'WORKING';

/** Where work stands, computed on read from the native harness's run events, else the VM's session report. */
export type CloudAgentWorkStatus = {
  __typename?: 'CloudAgentWorkStatus';
  /** When the fact behind the state happened, by the VM's clock. */
  at?: Maybe<Scalars['DateTime']['output']>;
  /** What a BLOCKED session waits on. Null when the harness doesn't say. */
  kind?: Maybe<CloudAgentBlockedKind>;
  /** The session's latest status line: its open question, failure or final summary. Written by the agent; display as plain text. Null unless you can manage this agent. */
  message?: Maybe<Scalars['String']['output']>;
  state: CloudAgentWorkState;
  /** DONE or ERROR, and the owner hasn't looked since. On an agent: any session is. Cleared by cloudAgentMarkSeen. */
  unseen: Scalars['Boolean']['output'];
};

export type CnameCheck = {
  __typename?: 'CnameCheck';
  link?: Maybe<Scalars['String']['output']>;
  message: Scalars['String']['output'];
  status: CnameCheckStatus;
};

export type CnameCheckStatus =
  | 'ERROR'
  | 'INFO'
  | 'INVALID'
  | 'VALID'
  | 'WAITING';

export type ComplianceAgreementsInfo = {
  __typename?: 'ComplianceAgreementsInfo';
  /** Whether the workspace has a signed Business Associate Agreement (HIPAA) */
  hasBAA: Scalars['Boolean']['output'];
  /** Whether the workspace has a Data Processing Agreement (GDPR) */
  hasDPA: Scalars['Boolean']['output'];
};

export type ConnectedServiceInstance = {
  __typename?: 'ConnectedServiceInstance';
  environmentId: Scalars['String']['output'];
  projectId: Scalars['String']['output'];
  serviceId: Scalars['String']['output'];
  serviceName?: Maybe<Scalars['String']['output']>;
};

export type Container = Node & {
  __typename?: 'Container';
  createdAt: Scalars['DateTime']['output'];
  deletedAt?: Maybe<Scalars['DateTime']['output']>;
  environment: Environment;
  environmentId: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  migratedAt?: Maybe<Scalars['DateTime']['output']>;
  plugin: Plugin;
  pluginId: Scalars['String']['output'];
};

export type CreateNotificationRuleInput = {
  channelConfigs: Array<Scalars['NotificationChannelConfig']['input']>;
  ephemeralEnvironments?: InputMaybe<Scalars['Boolean']['input']>;
  eventTypes: Array<Scalars['String']['input']>;
  projectId?: InputMaybe<Scalars['String']['input']>;
  severities?: InputMaybe<Array<NotificationSeverity>>;
  workspaceId: Scalars['String']['input'];
};

export type Credit = Node & {
  __typename?: 'Credit';
  amount: Scalars['Float']['output'];
  createdAt: Scalars['DateTime']['output'];
  customerId: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  memo?: Maybe<Scalars['String']['output']>;
  type: CreditType;
  updatedAt: Scalars['DateTime']['output'];
};

export type CreditType =
  | 'APPLIED'
  | 'CREDIT'
  | 'DEBIT'
  | 'STRIPE'
  | 'TRANSFER'
  | 'WAIVED';

export type CustomDomain = Domain & {
  __typename?: 'CustomDomain';
  /** @deprecated Removed; always null. */
  cdnMode?: Maybe<Scalars['String']['output']>;
  /** @deprecated Use the `status` field instead. */
  cnameCheck: CnameCheck;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  deletedAt?: Maybe<Scalars['DateTime']['output']>;
  domain: Scalars['String']['output'];
  edgeId?: Maybe<Scalars['String']['output']>;
  environmentId: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  isRailwayDomain: Scalars['Boolean']['output'];
  projectId?: Maybe<Scalars['String']['output']>;
  serviceId: Scalars['String']['output'];
  status: CustomDomainStatus;
  syncStatus: CustomDomainSyncStatus;
  targetPort?: Maybe<Scalars['Int']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type CustomDomainCreateInput = {
  domain: Scalars['String']['input'];
  environmentId: Scalars['String']['input'];
  projectId: Scalars['String']['input'];
  serviceId: Scalars['String']['input'];
  targetPort?: InputMaybe<Scalars['Int']['input']>;
};

export type CustomDomainStatus = {
  __typename?: 'CustomDomainStatus';
  cdnProvider?: Maybe<CdnProvider>;
  /** Human-readable error message when certificate issuance fails */
  certificateErrorMessage?: Maybe<Scalars['String']['output']>;
  /** Structured error type for programmatic handling */
  certificateErrorType?: Maybe<CertificateErrorType>;
  /** Whether the certificate issuance can be retried */
  certificateRetryable?: Maybe<Scalars['Boolean']['output']>;
  certificateStatus: CertificateStatus;
  certificateStatusDetailed?: Maybe<CertificateStatusDetailed>;
  certificates?: Maybe<Array<CertificatePublicData>>;
  dnsRecords: Array<DnsRecords>;
  verificationDnsHost?: Maybe<Scalars['String']['output']>;
  verificationToken?: Maybe<Scalars['String']['output']>;
  verified: Scalars['Boolean']['output'];
};

export type CustomDomainSyncStatus =
  | 'ACTIVE'
  | 'CREATING'
  | 'DELETED'
  | 'DELETING'
  | 'UNSPECIFIED'
  | 'UPDATING';

export type Customer = Node & {
  __typename?: 'Customer';
  /** The total amount of credits that have been applied during the current billing period. */
  appliedCredits: Scalars['Float']['output'];
  billingAddress?: Maybe<CustomerAddress>;
  billingEmail?: Maybe<Scalars['String']['output']>;
  billingPeriod: BillingPeriod;
  /** The total amount of unused credits for the customer. */
  creditBalance: Scalars['Float']['output'];
  credits: CustomerCreditsConnection;
  /** The current usage for the customer. This value is cached and may not be up to date. */
  currentUsage: Scalars['Float']['output'];
  defaultPaymentMethod?: Maybe<PaymentMethod>;
  defaultPaymentMethodId?: Maybe<Scalars['String']['output']>;
  hasExhaustedFreePlan: Scalars['Boolean']['output'];
  id: Scalars['ID']['output'];
  invoices: Array<CustomerInvoice>;
  isPrepaying: Scalars['Boolean']['output'];
  isTrialing: Scalars['Boolean']['output'];
  isUsageSubscriber: Scalars['Boolean']['output'];
  isWithdrawingToCredits: Scalars['Boolean']['output'];
  planLimitOverride?: Maybe<PlanLimitOverride>;
  /** The billing period before the current one. Null when there is none, such as during a trial or the first period of a subscription. */
  previousBillingPeriod?: Maybe<BillingPeriod>;
  remainingUsageCreditBalance: Scalars['Float']['output'];
  spendCommitment?: Maybe<SpendCommitment>;
  state: SubscriptionState;
  stripeCustomerId: Scalars['String']['output'];
  subscriptions: Array<CustomerSubscription>;
  supportedWithdrawalPlatforms: Array<WithdrawalPlatformTypes>;
  taxIds: Array<CustomerTaxId>;
  trialDaysRemaining: Scalars['Int']['output'];
  usageLimit?: Maybe<UsageLimit>;
  workspace: Workspace;
};


export type CustomerCreditsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};

export type CustomerAddress = {
  __typename?: 'CustomerAddress';
  city?: Maybe<Scalars['String']['output']>;
  country?: Maybe<Scalars['String']['output']>;
  line1?: Maybe<Scalars['String']['output']>;
  line2?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  postalCode?: Maybe<Scalars['String']['output']>;
  state?: Maybe<Scalars['String']['output']>;
};

export type CustomerCreditsConnection = {
  __typename?: 'CustomerCreditsConnection';
  edges: Array<CustomerCreditsConnectionEdge>;
  pageInfo: PageInfo;
};

export type CustomerCreditsConnectionEdge = {
  __typename?: 'CustomerCreditsConnectionEdge';
  cursor: Scalars['String']['output'];
  node: Credit;
};

export type CustomerInvoice = {
  __typename?: 'CustomerInvoice';
  amountDue: Scalars['Float']['output'];
  amountPaid: Scalars['Float']['output'];
  hostedURL?: Maybe<Scalars['String']['output']>;
  invoiceId: Scalars['String']['output'];
  items: Array<SubscriptionItem>;
  lastPaymentError?: Maybe<Scalars['String']['output']>;
  paymentIntentStatus?: Maybe<Scalars['String']['output']>;
  pdfURL?: Maybe<Scalars['String']['output']>;
  periodEnd: Scalars['String']['output'];
  periodStart: Scalars['String']['output'];
  reissuedInvoiceFrom?: Maybe<Scalars['String']['output']>;
  reissuedInvoiceOf?: Maybe<Scalars['String']['output']>;
  spendCommitmentPrepayment?: Maybe<Scalars['Boolean']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  subscriptionId?: Maybe<Scalars['String']['output']>;
  subscriptionStatus?: Maybe<Scalars['String']['output']>;
  total: Scalars['Int']['output'];
};

export type CustomerSubscription = {
  __typename?: 'CustomerSubscription';
  billingCycleAnchor: Scalars['DateTime']['output'];
  cancelAt?: Maybe<Scalars['String']['output']>;
  cancelAtPeriodEnd: Scalars['Boolean']['output'];
  couponId?: Maybe<Scalars['String']['output']>;
  discounts: Array<SubscriptionDiscount>;
  id: Scalars['String']['output'];
  items: Array<SubscriptionItem>;
  latestInvoiceId: Scalars['String']['output'];
  nextInvoiceCurrentTotal: Scalars['Int']['output'];
  nextInvoiceDate: Scalars['String']['output'];
  status: Scalars['String']['output'];
};

export type CustomerTaxId = {
  __typename?: 'CustomerTaxId';
  id: Scalars['String']['output'];
  type: Scalars['String']['output'];
  value: Scalars['String']['output'];
};

export type DnsRecordPurpose =
  | 'DNS_RECORD_PURPOSE_ACME_DNS01_CHALLENGE'
  | 'DNS_RECORD_PURPOSE_TRAFFIC_ROUTE'
  | 'DNS_RECORD_PURPOSE_UNSPECIFIED'
  | 'UNRECOGNIZED';

export type DnsRecordStatus =
  | 'DNS_RECORD_STATUS_PROPAGATED'
  | 'DNS_RECORD_STATUS_REQUIRES_UPDATE'
  | 'DNS_RECORD_STATUS_UNSPECIFIED'
  | 'UNRECOGNIZED';

export type DnsRecordType =
  | 'DNS_RECORD_TYPE_A'
  | 'DNS_RECORD_TYPE_CNAME'
  | 'DNS_RECORD_TYPE_NS'
  | 'DNS_RECORD_TYPE_TXT'
  | 'DNS_RECORD_TYPE_UNSPECIFIED'
  | 'UNRECOGNIZED';

export type DnsRecords = {
  __typename?: 'DNSRecords';
  currentValue: Scalars['String']['output'];
  fqdn: Scalars['String']['output'];
  hostlabel: Scalars['String']['output'];
  purpose: DnsRecordPurpose;
  recordType: DnsRecordType;
  requiredValue: Scalars['String']['output'];
  status: DnsRecordStatus;
  zone: Scalars['String']['output'];
};

export type DatabasePasswordResetInput = {
  databaseType: Scalars['String']['input'];
  environmentId: Scalars['String']['input'];
  /** Act on the database's read-only credential (the `READONLY_` variables) instead of the read and write one: adds it where the database has none, and gives it a new password where it has one. Either way the database redeploys; an HA cluster restarts its members one at a time and the call returns before that ends (`rotationInProgress`). */
  readOnly?: InputMaybe<Scalars['Boolean']['input']>;
  serviceId: Scalars['String']['input'];
};

export type DatabasePasswordResetResponse = {
  __typename?: 'DatabasePasswordResetResponse';
  newPassword: Scalars['String']['output'];
  /** True when an HA cluster's rotation is still running: `newPassword` is live only once `databasePasswordRotationProgress` reports DONE, and `updatedVariables` is empty until then. */
  rotationInProgress?: Maybe<Scalars['Boolean']['output']>;
  updatedVariables: Scalars['JSON']['output'];
};

export type DatabasePasswordRotationProgress = {
  __typename?: 'DatabasePasswordRotationProgress';
  completedMembers: Array<Scalars['String']['output']>;
  error?: Maybe<Scalars['String']['output']>;
  memberServiceId?: Maybe<Scalars['String']['output']>;
  memberServiceName?: Maybe<Scalars['String']['output']>;
  phase: Scalars['String']['output'];
};

export type Deployment = Node & {
  __typename?: 'Deployment';
  canRedeploy: Scalars['Boolean']['output'];
  canRollback: Scalars['Boolean']['output'];
  createdAt: Scalars['DateTime']['output'];
  creator?: Maybe<DeploymentCreator>;
  /** Check if a deployment's instances have all stopped */
  deploymentStopped: Scalars['Boolean']['output'];
  diagnosis?: Maybe<Scalars['DeploymentDiagnosis']['output']>;
  environment: Environment;
  environmentId: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  instances: Array<DeploymentDeploymentInstance>;
  /** Older terminal deployment kept as history only: it can be redeployed but not rolled back to. Whether its snapshot's variables are still returned is DeploymentSnapshot.variablesRedacted. */
  isArchived: Scalars['Boolean']['output'];
  meta?: Maybe<Scalars['DeploymentMeta']['output']>;
  projectId: Scalars['String']['output'];
  service: Service;
  serviceId?: Maybe<Scalars['String']['output']>;
  snapshotId?: Maybe<Scalars['String']['output']>;
  sockets: Array<DeploymentSocket>;
  staticUrl?: Maybe<Scalars['String']['output']>;
  status: DeploymentStatus;
  statusUpdatedAt?: Maybe<Scalars['DateTime']['output']>;
  suggestAddServiceDomain: Scalars['Boolean']['output'];
  updatedAt: Scalars['DateTime']['output'];
  url?: Maybe<Scalars['String']['output']>;
};

export type DeploymentCreator = {
  __typename?: 'DeploymentCreator';
  avatar?: Maybe<Scalars['String']['output']>;
  email: Scalars['String']['output'];
  id: Scalars['String']['output'];
  name?: Maybe<Scalars['String']['output']>;
};

export type DeploymentDeploymentInstance = {
  __typename?: 'DeploymentDeploymentInstance';
  id: Scalars['String']['output'];
  region?: Maybe<Scalars['String']['output']>;
  status: DeploymentInstanceStatus;
};

export type DeploymentEvent = Node & {
  __typename?: 'DeploymentEvent';
  completedAt?: Maybe<Scalars['DateTime']['output']>;
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  payload?: Maybe<DeploymentEventPayload>;
  step: DeploymentEventStep;
};

export type DeploymentEventPayload = {
  __typename?: 'DeploymentEventPayload';
  attempt?: Maybe<Scalars['Int']['output']>;
  detail?: Maybe<Scalars['String']['output']>;
  durationMs?: Maybe<Scalars['Int']['output']>;
  error?: Maybe<Scalars['String']['output']>;
  maxAttempts?: Maybe<Scalars['Int']['output']>;
  reason?: Maybe<Scalars['String']['output']>;
  skipped?: Maybe<Scalars['Boolean']['output']>;
};

export type DeploymentEventStep =
  | 'BUILD_IMAGE'
  | 'CONFIGURE_NETWORK'
  | 'CREATE_CONTAINER'
  | 'DRAIN_INSTANCES'
  | 'HEALTHCHECK'
  | 'MIGRATE_VOLUMES'
  | 'PRE_DEPLOY_COMMAND'
  | 'PUBLISH_IMAGE'
  | 'SNAPSHOT_CODE'
  | 'WAIT_FOR_DEPENDENCIES';

export type DeploymentInstanceExecution = Node & {
  __typename?: 'DeploymentInstanceExecution';
  completedAt?: Maybe<Scalars['DateTime']['output']>;
  createdAt: Scalars['DateTime']['output'];
  deploymentId: Scalars['String']['output'];
  deploymentMeta: Scalars['DeploymentMeta']['output'];
  exitCode?: Maybe<Scalars['Int']['output']>;
  id: Scalars['ID']['output'];
  /** The occurrence this execution was for. createdAt is when it started. */
  scheduledFor?: Maybe<Scalars['DateTime']['output']>;
  status: DeploymentInstanceStatus;
  /** What qualifies status: why it was SKIPPED (overlap, missed, refused), or a CRASHED timeout. */
  statusReason?: Maybe<Scalars['String']['output']>;
  /** What started this execution: its schedule, or Run now. */
  trigger?: Maybe<DeploymentInstanceExecutionTrigger>;
  updatedAt: Scalars['DateTime']['output'];
};

export type DeploymentInstanceExecutionCreateInput = {
  serviceInstanceId: Scalars['String']['input'];
};

export type DeploymentInstanceExecutionInput = {
  deploymentId: Scalars['String']['input'];
};

export type DeploymentInstanceExecutionListInput = {
  environmentId: Scalars['String']['input'];
  serviceId: Scalars['String']['input'];
};

export type DeploymentInstanceExecutionTrigger =
  | 'MANUAL'
  | 'SCHEDULED';

export type DeploymentInstanceStatus =
  | 'CRASHED'
  | 'CREATED'
  | 'EXITED'
  | 'INITIALIZING'
  | 'REMOVED'
  | 'REMOVING'
  | 'RESTARTING'
  | 'RUNNING'
  | 'SKIPPED'
  | 'STOPPED'
  | 'UNRESPONSIVE';

export type DeploymentListInput = {
  environmentId?: InputMaybe<Scalars['String']['input']>;
  includeDeleted?: InputMaybe<Scalars['Boolean']['input']>;
  projectId?: InputMaybe<Scalars['String']['input']>;
  serviceId?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<DeploymentStatusInput>;
};

export type DeploymentSnapshot = Node & {
  __typename?: 'DeploymentSnapshot';
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  updatedAt: Scalars['DateTime']['output'];
  /** Empty for archived deployments, whose variables are not kept (see variablesRedacted). */
  variables: Scalars['EnvironmentVariables']['output'];
  /** True when the snapshot belongs only to archived deployments, so its variables are not returned. */
  variablesRedacted: Scalars['Boolean']['output'];
};

export type DeploymentSocket = {
  __typename?: 'DeploymentSocket';
  ipv6: Scalars['Boolean']['output'];
  port: Scalars['Int']['output'];
  processName: Scalars['String']['output'];
  updatedAt: Scalars['Int']['output'];
};

export type DeploymentStatus =
  | 'BUILDING'
  | 'CRASHED'
  | 'DEPLOYING'
  | 'FAILED'
  | 'INITIALIZING'
  | 'NEEDS_APPROVAL'
  | 'QUEUED'
  | 'REMOVED'
  | 'REMOVING'
  | 'SKIPPED'
  | 'SLEEPING'
  | 'SUCCESS'
  | 'WAITING';

export type DeploymentStatusInput = {
  in?: InputMaybe<Array<DeploymentStatus>>;
  notIn?: InputMaybe<Array<DeploymentStatus>>;
};

export type DeploymentTrigger = Node & {
  __typename?: 'DeploymentTrigger';
  baseEnvironmentOverrideId?: Maybe<Scalars['String']['output']>;
  branch: Scalars['String']['output'];
  checkSuites: Scalars['Boolean']['output'];
  environmentId: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  projectId: Scalars['String']['output'];
  provider: Scalars['String']['output'];
  repository: Scalars['String']['output'];
  serviceId?: Maybe<Scalars['String']['output']>;
  validCheckSuites: Scalars['Int']['output'];
};

export type DeploymentTriggerCreateInput = {
  branch: Scalars['String']['input'];
  checkSuites?: InputMaybe<Scalars['Boolean']['input']>;
  environmentId: Scalars['String']['input'];
  projectId: Scalars['String']['input'];
  provider: Scalars['String']['input'];
  repository: Scalars['String']['input'];
  rootDirectory?: InputMaybe<Scalars['String']['input']>;
  serviceId: Scalars['String']['input'];
};

export type DeploymentTriggerUpdateInput = {
  branch?: InputMaybe<Scalars['String']['input']>;
  checkSuites?: InputMaybe<Scalars['Boolean']['input']>;
  repository?: InputMaybe<Scalars['String']['input']>;
  rootDirectory?: InputMaybe<Scalars['String']['input']>;
};

export type DisablePitrForHaClusterInput = {
  /** Environment containing the cluster */
  environmentId: Scalars['String']['input'];
  /** Project containing the cluster (returned in payload) */
  projectId: Scalars['String']['input'];
  /** The cluster's primary service (Postgres HA or MySQL HA). */
  rootServiceId: Scalars['String']['input'];
};

export type DisableServiceCdnInput = {
  environmentId: Scalars['String']['input'];
  serviceId: Scalars['String']['input'];
};

/** A single DNS query resolved for a service (one row per query, not aggregated) */
export type DnsQueryLog = {
  __typename?: 'DnsQueryLog';
  /** The IP addresses the name resolved to */
  answers: Array<Scalars['String']['output']>;
  /** Ordered CNAME targets the queried name aliased through before the final answer (empty when the response had no CNAME) */
  cnameChain: Array<Scalars['String']['output']>;
  /** The deployment ID */
  deploymentId: Scalars['String']['output'];
  /** The deployment instance ID */
  deploymentInstanceId: Scalars['String']['output'];
  /** The domain name that was looked up */
  qname: Scalars['String']['output'];
  /** The DNS record type queried (A, AAAA, TXT, ...) */
  qtype: Scalars['String']['output'];
  /** When the query was resolved (ISO timestamp) */
  queriedAt: Scalars['String']['output'];
  /** Whether the query targeted the internal zone or the public internet */
  queryZone: DnsQueryZone;
  /** The DNS response code (NOERROR, NXDOMAIN, SERVFAIL, ...) or synthetic TIMEOUT/ERROR when no upstream response was received */
  rcode: Scalars['String']['output'];
  /** The service ID that made the queries */
  serviceId: Scalars['String']['output'];
};

/** Whether a DNS query targeted the internal zone or the public internet */
export type DnsQueryZone =
  | 'external'
  | 'internal';

export type DockerComposeImport = {
  __typename?: 'DockerComposeImport';
  errors: Array<Scalars['String']['output']>;
  patch?: Maybe<Scalars['EnvironmentConfig']['output']>;
};

export type Domain = {
  /** @deprecated Removed; always null. */
  cdnMode?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  deletedAt?: Maybe<Scalars['DateTime']['output']>;
  domain: Scalars['String']['output'];
  edgeId?: Maybe<Scalars['String']['output']>;
  environmentId: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  projectId?: Maybe<Scalars['String']['output']>;
  serviceId: Scalars['String']['output'];
  targetPort?: Maybe<Scalars['Int']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type DomainAvailable = {
  __typename?: 'DomainAvailable';
  available: Scalars['Boolean']['output'];
  message: Scalars['String']['output'];
};

export type DomainWithStatus = {
  __typename?: 'DomainWithStatus';
  cdnProvider?: Maybe<CdnProvider>;
  /** Human-readable error message when certificate issuance fails */
  certificateErrorMessage?: Maybe<Scalars['String']['output']>;
  /** Structured error type for programmatic handling */
  certificateErrorType?: Maybe<CertificateErrorType>;
  /** Whether the certificate issuance can be retried */
  certificateRetryable?: Maybe<Scalars['Boolean']['output']>;
  certificateStatus: CertificateStatus;
  certificateStatusDetailed?: Maybe<CertificateStatusDetailed>;
  certificates?: Maybe<Array<CertificatePublicData>>;
  dnsRecords: Array<DnsRecords>;
  domain?: Maybe<Domain>;
};

export type EdgeCachingConfig = {
  __typename?: 'EdgeCachingConfig';
  defaultTtlSeconds: Scalars['Int']['output'];
  htmlCaching: Scalars['String']['output'];
  mode: Scalars['String']['output'];
  purgeOnDeploy: PurgeOnDeploy;
  staleWhileRevalidate: StaleWhileRevalidateConfig;
};

export type EdgeCachingConfigInput = {
  defaultTtlSeconds?: InputMaybe<Scalars['Int']['input']>;
  htmlCaching?: InputMaybe<Scalars['String']['input']>;
  mode?: InputMaybe<Scalars['String']['input']>;
  purgeOnDeploy?: InputMaybe<PurgeOnDeploy>;
  staleWhileRevalidate?: InputMaybe<StaleWhileRevalidateInput>;
};

export type EdgeConfig = {
  __typename?: 'EdgeConfig';
  caching?: Maybe<EdgeCachingConfig>;
  edgeRules?: Maybe<Scalars['JSON']['output']>;
  enabled: Scalars['Boolean']['output'];
  id: Scalars['String']['output'];
  overrides: Scalars['JSON']['output'];
  purgeEpoch: Scalars['Int']['output'];
  purgeEpochByKind: Scalars['JSON']['output'];
  tracing?: Maybe<EdgeTracingConfig>;
  underAttackModeUntil?: Maybe<Scalars['Int']['output']>;
};

export type EdgeConfigInput = {
  caching?: InputMaybe<EdgeCachingConfigInput>;
};

export type EdgeRuleDiagnostic = {
  __typename?: 'EdgeRuleDiagnostic';
  code: Scalars['String']['output'];
  message: Scalars['String']['output'];
  path: Scalars['String']['output'];
};

export type EdgeTracingConfig = {
  __typename?: 'EdgeTracingConfig';
  enabled: Scalars['Boolean']['output'];
  sampleRate?: Maybe<Scalars['Float']['output']>;
};

export type EgressGateway = {
  __typename?: 'EgressGateway';
  ipv4: Scalars['String']['output'];
  region: Scalars['String']['output'];
  zone?: Maybe<Scalars['String']['output']>;
};

export type EgressGatewayCreateInput = {
  environmentId: Scalars['String']['input'];
  region?: InputMaybe<Scalars['String']['input']>;
  serviceId: Scalars['String']['input'];
};

export type EgressGatewayServiceTargetInput = {
  allEnvironments?: InputMaybe<Scalars['Boolean']['input']>;
  environmentId: Scalars['String']['input'];
  serviceId: Scalars['String']['input'];
};

export type EgressMigrationEnvironmentResult = {
  __typename?: 'EgressMigrationEnvironmentResult';
  environmentId: Scalars['String']['output'];
  environmentName: Scalars['String']['output'];
  error?: Maybe<Scalars['String']['output']>;
  gateways: Array<EgressGateway>;
  success: Scalars['Boolean']['output'];
};

export type EgressMigrationResult = {
  __typename?: 'EgressMigrationResult';
  environments: Array<EgressMigrationEnvironmentResult>;
  ips: Array<EgressGateway>;
};

export type EnablePitrForHaClusterInput = {
  /** Environment containing the cluster */
  environmentId: Scalars['String']['input'];
  /** Project containing the cluster (returned in payload) */
  projectId: Scalars['String']['input'];
  /** The cluster's primary service (Postgres HA or MySQL HA). */
  rootServiceId: Scalars['String']['input'];
};

export type EnableServiceCdnInput = {
  config?: InputMaybe<EdgeConfigInput>;
  environmentId: Scalars['String']['input'];
  serviceId: Scalars['String']['input'];
};

export type Environment = Node & {
  __typename?: 'Environment';
  canAccess: Scalars['Boolean']['output'];
  canvasGroupRefs: Scalars['JSON']['output'];
  /** Services whose edge caching was turned off when the Railway Authentication default last turned on. */
  clearanceCachingTurnedOff: Array<Scalars['String']['output']>;
  /** Whether Railway Authentication protects this environment's services that have no setting of their own. */
  clearanceDefault: Scalars['Boolean']['output'];
  clearanceDefaultUpdatedAt?: Maybe<Scalars['DateTime']['output']>;
  /** When the current Railway Authentication default last finished reaching every service that inherits it. */
  clearancePropagatedAt?: Maybe<Scalars['DateTime']['output']>;
  clearancePropagationError?: Maybe<Scalars['String']['output']>;
  /** How many of the environment's services follow its Railway Authentication default, and how many have their own on or off. */
  clearanceServiceCounts: EnvironmentClearanceServiceCounts;
  config: Scalars['EnvironmentConfig']['output'];
  /** Opaque snapshot token of the environment's IaC-relevant config. Echo it back as baseConfigEtag on environmentApplyChangeSet for optimistic concurrency. */
  configEtag: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  deletedAt?: Maybe<Scalars['DateTime']['output']>;
  deploymentTriggers: EnvironmentDeploymentTriggersConnection;
  deployments: EnvironmentDeploymentsConnection;
  /** IaC resource address → partial name for this environment. '*' is the whole-project owner. Used so omit=delete only applies to resources this file already owns. */
  iacPartials?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  isEphemeral: Scalars['Boolean']['output'];
  meta?: Maybe<EnvironmentMeta>;
  name: Scalars['String']['output'];
  projectId: Scalars['String']['output'];
  serviceInstances: EnvironmentServiceInstancesConnection;
  sourceEnvironment?: Maybe<Environment>;
  /** Name of the environment this one was copied from. A project token can read this on its own environment. It does not grant access to the source environment. */
  sourceEnvironmentName?: Maybe<Scalars['String']['output']>;
  unmergedChangesCount?: Maybe<Scalars['Int']['output']>;
  updatedAt: Scalars['DateTime']['output'];
  variables: EnvironmentVariablesConnection;
  volumeInstances: EnvironmentVolumeInstancesConnection;
};


export type EnvironmentConfigArgs = {
  decryptVariables?: InputMaybe<Scalars['Boolean']['input']>;
};


export type EnvironmentDeploymentTriggersArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type EnvironmentDeploymentsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type EnvironmentServiceInstancesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type EnvironmentVariablesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type EnvironmentVolumeInstancesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};

export type EnvironmentClearanceDefaultUpdateInput = {
  enabled: Scalars['Boolean']['input'];
  environmentId: Scalars['String']['input'];
  projectId: Scalars['String']['input'];
};

export type EnvironmentClearanceServiceCounts = {
  __typename?: 'EnvironmentClearanceServiceCounts';
  inheriting: Scalars['Int']['output'];
  off: Scalars['Int']['output'];
  on: Scalars['Int']['output'];
};

export type EnvironmentConfigPlanCommentUpsertInput = {
  environmentId: Scalars['String']['input'];
  /** GitHub Actions OIDC token (id-token: write) with audience `railway`. Its `repository` claim proves the caller runs in the repo the comment is posted to. */
  githubOidcToken: Scalars['String']['input'];
  /** Structured plan summary: { changes: [{ kind?, summary }], destructive, sourceTree, configEtag, changeSetHash, cliVersion? }. The comment body is composed server-side. */
  plan: Scalars['JSON']['input'];
  prNumber: Scalars['Int']['input'];
};

export type EnvironmentConfigPlanCommentUpsertResult = {
  __typename?: 'EnvironmentConfigPlanCommentUpsertResult';
  commentId: Scalars['String']['output'];
  url: Scalars['String']['output'];
};

export type EnvironmentCreateInput = {
  /** If true, the changes will be applied in the background and the mutation will return immediately. If false, the mutation will wait for the changes to be applied before returning. */
  applyChangesInBackground?: InputMaybe<Scalars['Boolean']['input']>;
  ephemeral?: InputMaybe<Scalars['Boolean']['input']>;
  name: Scalars['String']['input'];
  projectId: Scalars['String']['input'];
  /** When committing the changes immediately, skip any initial deployments. */
  skipInitialDeploys?: InputMaybe<Scalars['Boolean']['input']>;
  /** Create the environment with all of the services, volumes, configuration, and variables from this source environment. */
  sourceEnvironmentId?: InputMaybe<Scalars['String']['input']>;
  /** Stage the initial changes for the environment. If false (default), the changes will be committed immediately. */
  stageInitialChanges?: InputMaybe<Scalars['Boolean']['input']>;
};

export type EnvironmentDeploymentTriggersConnection = {
  __typename?: 'EnvironmentDeploymentTriggersConnection';
  edges: Array<EnvironmentDeploymentTriggersConnectionEdge>;
  pageInfo: PageInfo;
};

export type EnvironmentDeploymentTriggersConnectionEdge = {
  __typename?: 'EnvironmentDeploymentTriggersConnectionEdge';
  cursor: Scalars['String']['output'];
  node: DeploymentTrigger;
};

export type EnvironmentDeploymentsConnection = {
  __typename?: 'EnvironmentDeploymentsConnection';
  edges: Array<EnvironmentDeploymentsConnectionEdge>;
  pageInfo: PageInfo;
};

export type EnvironmentDeploymentsConnectionEdge = {
  __typename?: 'EnvironmentDeploymentsConnectionEdge';
  cursor: Scalars['String']['output'];
  node: Deployment;
};

export type EnvironmentMeta = {
  __typename?: 'EnvironmentMeta';
  baseBranch?: Maybe<Scalars['String']['output']>;
  branch?: Maybe<Scalars['String']['output']>;
  latestSuccessfulGitHubDeploymentId?: Maybe<Scalars['Int']['output']>;
  prCommentId?: Maybe<Scalars['Int']['output']>;
  prNumber?: Maybe<Scalars['Int']['output']>;
  prRepo?: Maybe<Scalars['String']['output']>;
  prTitle?: Maybe<Scalars['String']['output']>;
  skippedResourceIds?: Maybe<Scalars['SkippedResourceIds']['output']>;
};

export type EnvironmentPatch = Node & {
  __typename?: 'EnvironmentPatch';
  appliedAt?: Maybe<Scalars['DateTime']['output']>;
  appliedBy?: Maybe<AppliedByMember>;
  createdAt: Scalars['DateTime']['output'];
  environment: Environment;
  environmentId: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  lastAppliedError?: Maybe<Scalars['String']['output']>;
  message?: Maybe<Scalars['String']['output']>;
  patch: Scalars['EnvironmentConfig']['output'];
  /** Whose staged changes these are: null for the environment's own, `agent:<id>` for a chat's. */
  stagingLane?: Maybe<Scalars['String']['output']>;
  status: EnvironmentPatchStatus;
  updatedAt: Scalars['DateTime']['output'];
  /** True when this patch is served from the long-term archive: variable names are kept, values are not. */
  variablesRedacted: Scalars['Boolean']['output'];
};


export type EnvironmentPatchPatchArgs = {
  decryptVariables?: InputMaybe<Scalars['Boolean']['input']>;
};

export type EnvironmentPatchStatus =
  | 'APPLYING'
  | 'COMMITTED'
  | 'FAILED'
  | 'STAGED';

export type EnvironmentRenameInput = {
  name: Scalars['String']['input'];
};

export type EnvironmentServiceInstancesConnection = {
  __typename?: 'EnvironmentServiceInstancesConnection';
  edges: Array<EnvironmentServiceInstancesConnectionEdge>;
  pageInfo: PageInfo;
};

export type EnvironmentServiceInstancesConnectionEdge = {
  __typename?: 'EnvironmentServiceInstancesConnectionEdge';
  cursor: Scalars['String']['output'];
  node: ServiceInstance;
};

export type EnvironmentTriggersDeployInput = {
  environmentId: Scalars['String']['input'];
  projectId: Scalars['String']['input'];
  serviceId: Scalars['String']['input'];
};

export type EnvironmentVariablesConnection = {
  __typename?: 'EnvironmentVariablesConnection';
  edges: Array<EnvironmentVariablesConnectionEdge>;
  pageInfo: PageInfo;
};

export type EnvironmentVariablesConnectionEdge = {
  __typename?: 'EnvironmentVariablesConnectionEdge';
  cursor: Scalars['String']['output'];
  node: Variable;
};

export type EnvironmentVolumeInstancesConnection = {
  __typename?: 'EnvironmentVolumeInstancesConnection';
  edges: Array<EnvironmentVolumeInstancesConnectionEdge>;
  pageInfo: PageInfo;
};

export type EnvironmentVolumeInstancesConnectionEdge = {
  __typename?: 'EnvironmentVolumeInstancesConnectionEdge';
  cursor: Scalars['String']['output'];
  node: VolumeInstance;
};

/** The estimated usage of a single measurement. */
export type EstimatedUsage = {
  __typename?: 'EstimatedUsage';
  /** The estimated value. */
  estimatedValue: Scalars['Float']['output'];
  /** The measurement that was estimated. */
  measurement: MetricMeasurement;
  projectId: Scalars['String']['output'];
};

export type Event = Node & {
  __typename?: 'Event';
  action: Scalars['String']['output'];
  /** Minimal event payload for activity feed list rendering. Avoids returning large deployment payload fields like commit messages. */
  activityPayload?: Maybe<Scalars['JSON']['output']>;
  createdAt: Scalars['DateTime']['output'];
  environment?: Maybe<Environment>;
  environmentId?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  object: Scalars['String']['output'];
  payload?: Maybe<Scalars['JSON']['output']>;
  project: Project;
  projectId?: Maybe<Scalars['String']['output']>;
  severity: EventSeverity;
};

export type EventFilterInput = {
  action?: InputMaybe<EventStringListFilter>;
  object?: InputMaybe<EventStringListFilter>;
  serviceId?: InputMaybe<EventStringListFilter>;
};

export type EventSeverity =
  | 'CRITICAL'
  | 'INFO'
  | 'NOTICE'
  | 'WARNING';

export type EventStringListFilter = {
  in?: InputMaybe<Array<Scalars['String']['input']>>;
  notIn?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type ExplicitOwnerInput = {
  /** The ID of the owner */
  id: Scalars['String']['input'];
  /** The type of owner */
  type?: InputMaybe<ResourceOwnerType>;
};

export type ExternalWorkspace = {
  __typename?: 'ExternalWorkspace';
  /** @deprecated Deprecated regions are no longer supported. */
  allowDeprecatedRegions?: Maybe<Scalars['Boolean']['output']>;
  avatar?: Maybe<Scalars['String']['output']>;
  banReason?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['DateTime']['output'];
  currentSessionHasAccess?: Maybe<Scalars['Boolean']['output']>;
  customerId?: Maybe<Scalars['String']['output']>;
  customerState: SubscriptionState;
  discordRole?: Maybe<Scalars['String']['output']>;
  has2FAEnforcement: Scalars['Boolean']['output'];
  hasAutomaticDiagnosis: Scalars['Boolean']['output'];
  /** @deprecated Deprecated in favour of the SpendCommitment schema. */
  hasBAA: Scalars['Boolean']['output'];
  hasGuardrailsAccess: Scalars['Boolean']['output'];
  /** @deprecated Deprecated in favour of the SpendCommitment schema. */
  hasRBAC: Scalars['Boolean']['output'];
  hasSAML: Scalars['Boolean']['output'];
  id: Scalars['String']['output'];
  isTrialing?: Maybe<Scalars['Boolean']['output']>;
  name: Scalars['String']['output'];
  plan: Plan;
  preferredRegion?: Maybe<Scalars['String']['output']>;
  projects: Array<Project>;
  redactedDueTo2FAPending: Scalars['Boolean']['output'];
  subscriptionPlanLimit?: Maybe<Scalars['SubscriptionPlanLimit']['output']>;
  teamId?: Maybe<Scalars['String']['output']>;
};

export type FeatureFlagToggleInput = {
  flag: ActiveFeatureFlag;
};

export type FunctionRuntime = {
  __typename?: 'FunctionRuntime';
  /** The image of the function runtime */
  image: Scalars['String']['output'];
  /** The latest version of the function runtime */
  latestVersion: FunctionRuntimeVersion;
  /** The name of the function runtime */
  name: FunctionRuntimeName;
  /** The versions of the function runtime */
  versions: Array<FunctionRuntimeVersion>;
};

/** Supported function runtime environments */
export type FunctionRuntimeName =
  | 'bun';

export type FunctionRuntimeVersion = {
  __typename?: 'FunctionRuntimeVersion';
  image: Scalars['String']['output'];
  tag: Scalars['String']['output'];
};

export type GitHubAccess = {
  __typename?: 'GitHubAccess';
  hasAccess: Scalars['Boolean']['output'];
  isPublic: Scalars['Boolean']['output'];
};

export type GitHubBranch = {
  __typename?: 'GitHubBranch';
  name: Scalars['String']['output'];
};

export type GitHubCheck = {
  __typename?: 'GitHubCheck';
  name: Scalars['String']['output'];
  status: Scalars['String']['output'];
};

export type GitHubPrInfo = {
  __typename?: 'GitHubPRInfo';
  additions: Scalars['Int']['output'];
  author: Scalars['String']['output'];
  body: Scalars['String']['output'];
  changedFiles: Scalars['Int']['output'];
  checks: Array<GitHubCheck>;
  deletions: Scalars['Int']['output'];
  mergeable?: Maybe<Scalars['Boolean']['output']>;
  state: Scalars['String']['output'];
  title: Scalars['String']['output'];
};

export type GitHubPrInfoResult = {
  __typename?: 'GitHubPRInfoResult';
  error?: Maybe<Scalars['String']['output']>;
  prInfo?: Maybe<GitHubPrInfo>;
};

export type GitHubRepo = {
  __typename?: 'GitHubRepo';
  defaultBranch: Scalars['String']['output'];
  description?: Maybe<Scalars['String']['output']>;
  fullName: Scalars['String']['output'];
  id: Scalars['Int']['output'];
  installationId: Scalars['String']['output'];
  isPrivate: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
  ownerAvatarUrl?: Maybe<Scalars['String']['output']>;
};

export type GitHubRepoDeployInput = {
  branch?: InputMaybe<Scalars['String']['input']>;
  environmentId?: InputMaybe<Scalars['String']['input']>;
  projectId: Scalars['String']['input'];
  repo: Scalars['String']['input'];
};

export type GitHubRepoUpdateInput = {
  environmentId: Scalars['String']['input'];
  projectId: Scalars['String']['input'];
  serviceId: Scalars['String']['input'];
};

export type GitHubRepoWithoutInstallation = {
  __typename?: 'GitHubRepoWithoutInstallation';
  defaultBranch: Scalars['String']['output'];
  description?: Maybe<Scalars['String']['output']>;
  fullName: Scalars['String']['output'];
  id: Scalars['Int']['output'];
  isPrivate: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
};

/** An SSH public key from GitHub. */
export type GitHubSshKey = {
  __typename?: 'GitHubSshKey';
  id: Scalars['Int']['output'];
  key: Scalars['String']['output'];
  title: Scalars['String']['output'];
};

export type Group = Node & {
  __typename?: 'Group';
  color?: Maybe<Scalars['String']['output']>;
  groupId?: Maybe<Scalars['String']['output']>;
  icon?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  isCollapsed?: Maybe<Scalars['Boolean']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  project: Project;
  projectId: Scalars['String']['output'];
};

export type HealthcheckType =
  | 'EXEC'
  | 'HTTP'
  | 'TCP';

export type HistoryFilterInput = {
  actions?: InputMaybe<Array<Scalars['String']['input']>>;
  /** ACTIVITY_FEED narrows history to what the dashboard's feed shows. It admits rows belonging to the project rather than to one environment, so a service arriving or leaving still appears. When `serviceIds` is given it also keeps rows that name no service, so the caller can scope them itself, and bounds the scan to thirty days unless `since` says otherwise. Leave unset for raw history. */
  mode?: InputMaybe<HistoryFilterMode>;
  objects?: InputMaybe<Array<Scalars['String']['input']>>;
  /** Any of '', 'applied', 'failed'. */
  outcomes?: InputMaybe<Array<Scalars['String']['input']>>;
  serviceIds?: InputMaybe<Array<Scalars['String']['input']>>;
  /** Inclusive ISO timestamp lower bound. */
  since?: InputMaybe<Scalars['String']['input']>;
};

/** A named reading of history, not a peer of the filter's own fields: a mode expands into them. */
export type HistoryFilterMode =
  | 'ACTIVITY_FEED';

/** The result of an HTTP duration metrics query. */
export type HttpDurationMetricsResult = {
  __typename?: 'HttpDurationMetricsResult';
  /** The samples of HTTP duration metrics. */
  samples: Array<HttpDurationMetricsSample>;
};

/** A single sample of HTTP duration metrics. */
export type HttpDurationMetricsSample = {
  __typename?: 'HttpDurationMetricsSample';
  /** 50th percentile (median) request duration in milliseconds. */
  p50: Scalars['Float']['output'];
  /** 90th percentile request duration in milliseconds. */
  p90: Scalars['Float']['output'];
  /** 95th percentile request duration in milliseconds. */
  p95: Scalars['Float']['output'];
  /** 99th percentile request duration in milliseconds. */
  p99: Scalars['Float']['output'];
  /** The timestamp of the sample. Represented as number of seconds since the Unix epoch. */
  ts: Scalars['Int']['output'];
};

/** The result of a http logs query. */
export type HttpLog = {
  __typename?: 'HttpLog';
  /** The client user agent */
  clientUa: Scalars['String']['output'];
  /** The deployment ID that was requested */
  deploymentId: Scalars['String']['output'];
  /** The deployment instance ID that was requested */
  deploymentInstanceId: Scalars['String']['output'];
  /** The downstream HTTP protocol version */
  downstreamProto: Scalars['String']['output'];
  /** The edge region the client connected to */
  edgeRegion: Scalars['String']['output'];
  /** The requested host */
  host: Scalars['String']['output'];
  /** The http status of the log */
  httpStatus: Scalars['Int']['output'];
  /** The request HTTP method */
  method: Scalars['String']['output'];
  /** The requested path */
  path: Scalars['String']['output'];
  /** The unique request ID */
  requestId: Scalars['String']['output'];
  /** Details about the upstream response */
  responseDetails: Scalars['String']['output'];
  /** Received bytes */
  rxBytes: Scalars['Int']['output'];
  /** The source IP of the request */
  srcIp: Scalars['String']['output'];
  /** The timestamp the log was created */
  timestamp: Scalars['String']['output'];
  /** The total duration the request took */
  totalDuration: Scalars['Int']['output'];
  /** Outgoing bytes */
  txBytes: Scalars['Int']['output'];
  /** The upstream address */
  upstreamAddress: Scalars['String']['output'];
  /** Any upstream errors that occurred */
  upstreamErrors: Scalars['String']['output'];
  /** The upstream HTTP protocol version */
  upstreamProto: Scalars['String']['output'];
  /** How long the upstream request took to respond */
  upstreamRqDuration: Scalars['Int']['output'];
};

/** Which HTTP metric an HTTP_METRICS_ITEM widget renders. */
export type HttpMetricKind =
  | 'LATENCY'
  | 'REQUESTS'
  | 'STATUS_RATIO';

/** HTTP metrics grouped by status code. */
export type HttpMetricsByStatusResult = {
  __typename?: 'HttpMetricsByStatusResult';
  /** The samples of HTTP metrics for this status code. */
  samples: Array<HttpMetricsSample>;
  /** The HTTP status code. */
  statusCode: Scalars['Int']['output'];
};

/** The result of an HTTP metrics query. */
export type HttpMetricsResult = {
  __typename?: 'HttpMetricsResult';
  /** The samples of HTTP metrics. */
  samples: Array<HttpMetricsSample>;
};

/** A single sample of an HTTP metric. */
export type HttpMetricsSample = {
  __typename?: 'HttpMetricsSample';
  /** The timestamp of the sample. Represented as number of seconds since the Unix epoch. */
  ts: Scalars['Int']['output'];
  /** The value of the sample (count of requests). */
  value: Scalars['Float']['output'];
};

export type IacPartialOwnershipResult = {
  __typename?: 'IacPartialOwnershipResult';
  /** Resource addresses whose ownership changed. */
  affectedResources: Array<Scalars['String']['output']>;
  /** The environment's complete ownership map after the change. */
  iacPartials: Scalars['JSON']['output'];
};

export type Incident = {
  __typename?: 'Incident';
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  id: Scalars['String']['output'];
  message: Scalars['String']['output'];
  status: IncidentStatus;
  url: Scalars['String']['output'];
};

export type IncidentStatus =
  | 'IDENTIFIED'
  | 'INVESTIGATING'
  | 'MONITORING'
  | 'RESOLVED';

export type InviteCode = Node & {
  __typename?: 'InviteCode';
  code: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  /** When this invite link expires. */
  expiresAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  isExpired: Scalars['Boolean']['output'];
  project: Project;
  projectId: Scalars['String']['output'];
  role: ProjectRole;
};

export type JobApplicationCreateInput = {
  email: Scalars['String']['input'];
  jobId: Scalars['String']['input'];
  name: Scalars['String']['input'];
  turnstileToken?: InputMaybe<Scalars['String']['input']>;
  why: Scalars['String']['input'];
};

export type KeyType =
  | 'KEY_TYPE_ECDSA'
  | 'KEY_TYPE_RSA_2048'
  | 'KEY_TYPE_RSA_4096'
  | 'KEY_TYPE_UNSPECIFIED'
  | 'UNRECOGNIZED';

/** The result of a logs query. */
export type Log = {
  __typename?: 'Log';
  /** The attributes that were parsed from a structured log */
  attributes: Array<LogAttribute>;
  /** The contents of the log message */
  message: Scalars['String']['output'];
  /** The severity of the log message (eg. err) */
  severity?: Maybe<Scalars['String']['output']>;
  /** The tags that were associated with the log */
  tags?: Maybe<LogTags>;
  /** The timestamp of the log message in format RFC3339 (nano) */
  timestamp: Scalars['String']['output'];
};

/** The attributes associated with a structured log */
export type LogAttribute = {
  __typename?: 'LogAttribute';
  key: Scalars['String']['output'];
  value: Scalars['String']['output'];
};

/** The tags associated with a specific log */
export type LogTags = {
  __typename?: 'LogTags';
  deploymentId?: Maybe<Scalars['String']['output']>;
  deploymentInstanceId?: Maybe<Scalars['String']['output']>;
  environmentId?: Maybe<Scalars['String']['output']>;
  /** @deprecated Plugins have been removed */
  pluginId?: Maybe<Scalars['String']['output']>;
  projectId?: Maybe<Scalars['String']['output']>;
  serviceId?: Maybe<Scalars['String']['output']>;
  snapshotId?: Maybe<Scalars['String']['output']>;
};

export type LoginSessionAuthInput = {
  code: Scalars['String']['input'];
  hostname?: InputMaybe<Scalars['String']['input']>;
};

/** Where the CLI that started a login session connected from. */
export type LoginSessionOrigin = {
  __typename?: 'LoginSessionOrigin';
  ip?: Maybe<Scalars['String']['output']>;
  requestedAt?: Maybe<Scalars['DateTime']['output']>;
  /** Whether this request comes from the same IP as the CLI. False when the CLI's IP is unknown. */
  sameNetwork: Scalars['Boolean']['output'];
};

export type MaintainerWorkspace = {
  __typename?: 'MaintainerWorkspace';
  avatar?: Maybe<Scalars['String']['output']>;
  id: Scalars['String']['output'];
  name: Scalars['String']['output'];
  partnerProfile?: Maybe<PartnerProfile>;
};

export type Maintenance = {
  __typename?: 'Maintenance';
  id: Scalars['String']['output'];
  message: Scalars['String']['output'];
  start: Scalars['DateTime']['output'];
  status: MaintenanceStatus;
  url: Scalars['String']['output'];
};

export type MaintenanceStatus =
  | 'COMPLETED'
  | 'INPROGRESS'
  | 'NOTSTARTEDYET';

/** A single sample of a metric. */
export type Metric = {
  __typename?: 'Metric';
  /** The timestamp of the sample. Represented has number of seconds since the Unix epoch. */
  ts: Scalars['Int']['output'];
  /** The value of the sample. */
  value: Scalars['Float']['output'];
};

/** A thing that can be measured on Railway. */
export type MetricMeasurement =
  | 'AGENT_CACHE_READ_TOKENS'
  | 'AGENT_CACHE_WRITE_TOKENS'
  | 'AGENT_INPUT_TOKENS'
  | 'AGENT_OUTPUT_TOKENS'
  | 'AGENT_SPEND_USD'
  | 'BACKUP_USAGE_GB'
  | 'CPU_LIMIT'
  | 'CPU_USAGE'
  | 'CPU_USAGE_2'
  | 'DISK_USAGE_GB'
  | 'EPHEMERAL_DISK_USAGE_GB'
  | 'MEASUREMENT_UNSPECIFIED'
  | 'MEMORY_LIMIT_GB'
  | 'MEMORY_USAGE_GB'
  | 'NETWORK_RX_GB'
  | 'NETWORK_TX_GB'
  | 'UNRECOGNIZED';

/** A property that can be used to group metrics. */
export type MetricTag =
  | 'BILLABLE'
  | 'DEPLOYMENT_ID'
  | 'DEPLOYMENT_INSTANCE_ID'
  | 'ENVIRONMENT_ID'
  | 'FEATURE'
  | 'HOST_TYPE'
  | 'KEY_UNSPECIFIED'
  | 'MODEL'
  | 'PLUGIN_ID'
  | 'PROJECT_ID'
  | 'REGION'
  | 'SERVICE_ID'
  | 'UNRECOGNIZED'
  | 'VM_ID'
  | 'VOLUME_ID'
  | 'VOLUME_INSTANCE_ID'
  | 'WORKLOAD_KIND';

/** The tags that were used to group the metric. */
export type MetricTags = {
  __typename?: 'MetricTags';
  deploymentId?: Maybe<Scalars['String']['output']>;
  deploymentInstanceId?: Maybe<Scalars['String']['output']>;
  environmentId?: Maybe<Scalars['String']['output']>;
  /** @deprecated Plugins have been removed */
  pluginId?: Maybe<Scalars['String']['output']>;
  projectId?: Maybe<Scalars['String']['output']>;
  region?: Maybe<Scalars['String']['output']>;
  serviceId?: Maybe<Scalars['String']['output']>;
  volumeId?: Maybe<Scalars['String']['output']>;
  volumeInstanceId?: Maybe<Scalars['String']['output']>;
};

/** The result of a metrics query. */
export type MetricsResult = {
  __typename?: 'MetricsResult';
  /** The measurement of the metric. */
  measurement: MetricMeasurement;
  /** The tags that were used to group the metric. Only the tags that were used to by will be present. */
  tags: MetricTags;
  /** The samples of the metric. */
  values: Array<Metric>;
};

export type MonitorAlertResourceType =
  | 'SERVICE'
  | 'VOLUME';

export type MonitorConfigInput = {
  threshold?: InputMaybe<MonitorThresholdConfigInput>;
  type: MonitorType;
};

export type MonitorStatus =
  | 'ALERT'
  | 'OK';

export type MonitorThresholdCondition =
  | 'above'
  | 'below';

export type MonitorThresholdConfig = {
  __typename?: 'MonitorThresholdConfig';
  condition: MonitorThresholdCondition;
  measurement?: Maybe<MetricMeasurement>;
  threshold: Scalars['Float']['output'];
  type: Scalars['String']['output'];
};

export type MonitorThresholdConfigInput = {
  condition: MonitorThresholdCondition;
  threshold: Scalars['Float']['input'];
};

export type MonitorType =
  | 'threshold';

export type Mutation = {
  __typename?: 'Mutation';
  /** Create an access group in a workspace. */
  accessGroupCreate: AccessGroup;
  /** Delete an access group. */
  accessGroupDelete: Scalars['Boolean']['output'];
  /** Add a workspace member to an access group. */
  accessGroupMemberAdd: AccessGroupMember;
  /** Remove a member from an access group. */
  accessGroupMemberRemove: Scalars['Boolean']['output'];
  /** Attach a project to an access group. */
  accessGroupProjectAttach: AccessGroupProject;
  /** Detach a project from an access group. */
  accessGroupProjectDetach: Scalars['Boolean']['output'];
  /** Update an access group's name or role. */
  accessGroupUpdate: AccessGroup;
  /** Send feedback about the agent dashboard to the Railway team. True once delivered. */
  agentDashboardFeedbackCreate: Scalars['Boolean']['output'];
  /** Set agent usage limit for a workspace */
  agentUsageLimitSet: Scalars['Boolean']['output'];
  /** Creates a new API token. */
  apiTokenCreate: Scalars['String']['output'];
  /** Deletes an API token. */
  apiTokenDelete: Scalars['Boolean']['output'];
  /** Sets the base environment override for a deployment trigger. */
  baseEnvironmentOverride: Scalars['Boolean']['output'];
  /** Remove a Railway agent chat binding. Requires admin on the binding's workspace. */
  botScopeBindingRemove: Scalars['Boolean']['output'];
  /** Create a bucket in a project */
  bucketCreate: Bucket;
  /** Reset the credentials for a bucket in an environment */
  bucketCredentialsReset: BucketS3CompatibleCredentials;
  /** Updates a bucket. */
  bucketUpdate: Bucket;
  /** Cancels an in-progress PITR enable/disable rollout on an HA database cluster and resets its progress so the UI re-reads from the live cluster. No-ops when nothing is running. */
  cancelPitrHaWorkflow: Scalars['Boolean']['output'];
  /** Merge a canvas layout from one environment into another. Re-computes the merge from current state and applies mutations. */
  canvasViewMerge: Scalars['Boolean']['output'];
  /** Clears the recorded progress of a finished PITR enable/disable rollout so the Backups page starts fresh. A rollout still in progress cannot be cleared. */
  clearPitrHaWorkflowProgress: Scalars['Boolean']['output'];
  /** Creates a Railway Authentication token for a project's protected services and returns it once. Requires a workspace admin and the workspace's Railway Authentication entitlement. */
  clearanceTokenCreate: ClearanceTokenCreatePayload;
  /** Revokes a Railway Authentication token. Requires a workspace admin; works without the entitlement. Revoking a revoked token succeeds. */
  clearanceTokenRevoke: Scalars['Boolean']['output'];
  /** Track CLI authentication-attempt outcomes (signup / sign-in funnel) */
  cliAuthEventTrack: Scalars['Boolean']['output'];
  /** Track events from the Railway CLI */
  cliEventTrack: Scalars['Boolean']['output'];
  /** Archive a cloud agent, hiding it from lists of unarchived agents. Requires permission to manage the agent. */
  cloudAgentArchive: Scalars['Boolean']['output'];
  /** Checkpoint the agent's disk. Poll cloudAgentCheckpoint until SUCCEEDED. */
  cloudAgentCheckpointCreate: CloudAgentCheckpoint;
  /** Delete a checkpoint. */
  cloudAgentCheckpointDelete: Scalars['Boolean']['output'];
  /** Create a cloud agent. */
  cloudAgentCreate: CloudAgent;
  /** Delete a cloud agent. */
  cloudAgentDelete: Scalars['Boolean']['output'];
  /** Build the agent's code inside its own VM and deploy it. Creates the named service (default: the agent's name) or reuses it. Needs an agent booted with the builder. */
  cloudAgentDeploy: CloudAgentDeployResult;
  /** Report how long a chat flow took on the client. Fire and forget: the result carries nothing. */
  cloudAgentExperienceReport: Scalars['Boolean']['output'];
  /** Send lightweight agent feedback to Railway. Returns the report ID after delivery. */
  cloudAgentFeedbackCreate: Scalars['String']['output'];
  /** Duplicate a running cloud agent. With sessionId, the new agent keeps that chat and its history; without it, it starts with no chats. */
  cloudAgentFork: CloudAgent;
  /** A token for the agent's harness gate: its WebSocket (see agentWsUrl) and its HTTP endpoints on the same host. It is valid for 5 minutes, and any request made before then can reuse it. */
  cloudAgentHarnessToken: Scalars['String']['output'];
  /** Mark the agent's finished and failed sessions as seen, or only sessionId's. Requires permission to manage the agent. */
  cloudAgentMarkSeen: Scalars['Boolean']['output'];
  /** Name one output of a chat (a turn that puts something out) once, by what the turn does: from what it asked, the agent's plan and, once done, its reply. A turn already named keeps its name. Null when nothing usable came of it. Requires permission to manage the agent. */
  cloudAgentOutputName?: Maybe<Scalars['String']['output']>;
  /** Create an agent in a workspace's Scratchpad. */
  cloudAgentScratchpadCreate: CloudAgent;
  /** Promote a draft to a workspace project without deploying it. */
  cloudAgentScratchpadPromote: CloudAgent;
  /** Set a session's title, shown over its generated one. An empty title clears it. */
  cloudAgentSessionRename: Scalars['Boolean']['output'];
  /** Sleep a running cloud agent, keeping its volume. Processes on the machine are terminated; waking re-runs its entrypoint. */
  cloudAgentSleep: CloudAgent;
  /** Report the current coding-agent session state. */
  cloudAgentStateReport: Scalars['Boolean']['output'];
  /** Stop a task. Before its prompt is sent it never starts; after, only its own run is aborted. The task ends CANCELLED, with "The task was cancelled" as its error. A finished task is left as is. */
  cloudAgentTaskCancel: CloudAgentTaskCancelResult;
  /** Start a task and return its handle. Creates a fresh agent by default; replyToTaskId continues the original conversation. */
  cloudAgentTaskDispatch: CloudAgentTaskHandle;
  /** Publish what the task's agent offered to publish (see cloudAgentTask's `publish`): create a GitHub repository owned by the caller, push the agent's workspace to it, create the Railway service the agent configured, and deploy. The same as the Publish button in the agent's chat. Returns once the publish has started; poll cloudAgentTask's `publish` for the outcome. */
  cloudAgentTaskPublish: CloudAgentTaskPublish;
  /** Recover the latest task response from the agent. May wake the VM. */
  cloudAgentTaskRecover: CloudAgentTaskResult;
  /** Answer a question the task is waiting on. Wakes a sleeping VM to deliver it (the question survives sleep); poll cloudAgentTask for the outcome. */
  cloudAgentTaskRespond: CloudAgentTaskRespondResult;
  /** Restore an archived cloud agent. Requires permission to manage the agent. */
  cloudAgentUnarchive: Scalars['Boolean']['output'];
  /** Wake a sleeping cloud agent. */
  cloudAgentWake: CloudAgent;
  /** Creates a new custom domain. */
  customDomainCreate: CustomDomain;
  /** Deletes a custom domain. */
  customDomainDelete: Scalars['Boolean']['output'];
  /** Requests a new certificate for a custom domain. Refused while the current certificate is valid for more than 30 days, and within 15 minutes of the previous request for the domain. */
  customDomainIssueCertificate: Scalars['Boolean']['output'];
  /** Updates a custom domain. */
  customDomainUpdate: Scalars['Boolean']['output'];
  /** Create a free plan subscription for a customer */
  customerCreateFreePlanSubscription: Scalars['Boolean']['output'];
  /** Toggle whether a customer is automatically withdrawing to credits */
  customerTogglePayoutsToCredits: Scalars['Boolean']['output'];
  /** Reset database credentials, coordinating all members for an HA cluster. On an HA cluster the rotation keeps running after this returns (`rotationInProgress`); follow `databasePasswordRotationProgress` until it reports DONE. */
  databasePasswordReset: DatabasePasswordResetResponse;
  /** Approves a deployment. */
  deploymentApprove: Scalars['Boolean']['output'];
  /** Cancels a deployment. */
  deploymentCancel: Scalars['Boolean']['output'];
  /** Invoke a deployment instance execution. */
  deploymentInstanceExecutionCreate: Scalars['Boolean']['output'];
  /** Redeploys a deployment. */
  deploymentRedeploy: Deployment;
  /** Removes a deployment. */
  deploymentRemove: Scalars['Boolean']['output'];
  /** Restarts a deployment. */
  deploymentRestart: Scalars['Boolean']['output'];
  /** Rolls back to a deployment. */
  deploymentRollback: Scalars['Boolean']['output'];
  /** Puts a Serverless deployment to sleep now, as an idle one sleeps. The next request wakes it. */
  deploymentSleep: Scalars['Boolean']['output'];
  /** Stops a deployment. */
  deploymentStop: Scalars['Boolean']['output'];
  /** Creates a deployment trigger. */
  deploymentTriggerCreate: DeploymentTrigger;
  /** Deletes a deployment trigger. */
  deploymentTriggerDelete: Scalars['Boolean']['output'];
  /** Updates a deployment trigger. */
  deploymentTriggerUpdate: DeploymentTrigger;
  /** Forget the box `ssh dev.new` lands you in; the next connection creates a new one. */
  devNewLandingTargetClear: Scalars['Boolean']['output'];
  /** Make this cloud agent the box `ssh dev.new` lands you in. Replaces any previous choice. */
  devNewLandingTargetSet: CloudAgent;
  /** Disables point-in-time recovery on an HA database cluster with the same rolling rollout as enable. The backup bucket is left intact, so existing backup history is preserved. */
  disablePitrForHaCluster: TemplateDeployPayload;
  /** Disables CDN for a service, soft-deleting the edge config. */
  disableServiceCdn: Scalars['Boolean']['output'];
  /** Create services and volumes from docker compose */
  dockerComposeImport: DockerComposeImport;
  /** Create a new egress gateway association for a service instance */
  egressGatewayAssociationCreate: Array<EgressGateway>;
  /** Clear all egress gateway associations for a service instance */
  egressGatewayAssociationsClear: Scalars['Boolean']['output'];
  /** Preview the HA static egress IPs that would be assigned, without applying them. Set allEnvironments to cover all of the service's environments. */
  egressGatewayHAMigrationPreview: EgressMigrationResult;
  /** Switch a service from HA static egress IPs back to a standard static IP. Set allEnvironments to apply to all of the service's environments. */
  egressGatewayRollbackFromHA: Array<EgressGateway>;
  /** Enable HA static egress IPs for a service. Set allEnvironments to apply to all of the service's environments. */
  egressGatewayUpgradeToHA: Array<EgressGateway>;
  /** Cancel the authenticated user's pending email change, so its link stops working. */
  emailChangeCancel: Scalars['Boolean']['output'];
  /** Change the User's account email if there is a valid change email request. */
  emailChangeConfirm: Scalars['Boolean']['output'];
  /** Email a confirmation link to a new address for the authenticated user. Replaces any pending email change, so earlier links stop working. */
  emailChangeInitiate: Scalars['Boolean']['output'];
  /** Enables point-in-time recovery on an HA database cluster (Postgres HA, MySQL HA) with a rolling, near-zero-downtime rollout across its members. Safe to retry. */
  enablePitrForHaCluster: TemplateDeployPayload;
  /** Enables CDN for a service, creating an edge config and attaching all live domains. */
  enableServiceCdn: EdgeConfig;
  /** Experimental: applies an intent-level RailwayChangeSet and returns operation results. */
  environmentApplyChangeSet: ChangeSetApplyResult;
  /** Sets whether Railway Authentication protects an environment's services that have no setting of their own, and pushes it to them. Requires a workspace admin; turning it on also requires the workspace's Railway Authentication entitlement. Services with edge caching on that it protects have their caching turned off. */
  environmentClearanceDefaultUpdate: Scalars['Boolean']['output'];
  /** Posts or updates a `railway config plan` comment on a GitHub pull request under the Railway app identity. The caller proves it runs in the target repo with a GitHub Actions OIDC token; the comment body is composed server-side from the structured plan. */
  environmentConfigPlanCommentUpsert: EnvironmentConfigPlanCommentUpsertResult;
  /** Creates a new environment. */
  environmentCreate: Environment;
  /** Deletes an environment. */
  environmentDelete: Scalars['Boolean']['output'];
  /** Release resources from a named IaC partial without deleting, redeploying, or changing them. Omit resources to release the entire partial. Whole-project management is possible once no named partials remain. A later named-partial apply can claim released resources again. */
  environmentIacPartialRelease: IacPartialOwnershipResult;
  /** Transfer resources between named IaC partials without deleting, redeploying, or changing them. Omit resources to transfer the entire source partial. The destination may be a new or existing partial. */
  environmentIacPartialTransfer: IacPartialOwnershipResult;
  /** Commit the provided patch to the environment. */
  environmentPatchCommit: Scalars['String']['output'];
  /** Commits the staged changes for a single environment. */
  environmentPatchCommitStaged: Scalars['String']['output'];
  /** Acknowledge a FAILED patch so it no longer shows as the environment's latest failure. The patch is left untouched. */
  environmentPatchDismissFailure: Scalars['Boolean']['output'];
  /** Copy a FAILED patch's changes into the environment's staged patch (creating one if needed). The FAILED patch is left untouched. */
  environmentPatchRestage: EnvironmentPatch;
  /** Experimental: previews an intent-level RailwayChangeSet without side effects. */
  environmentPreviewChangeSet: ChangeSetPreview;
  /** Renames an environment. */
  environmentRename: Environment;
  /** Sets the staged patch for a single environment. */
  environmentStageChanges: EnvironmentPatch;
  /** Deploys all connected triggers for an environment. */
  environmentTriggersDeploy: Scalars['Boolean']['output'];
  /** Deploy a service that was skipped when its environment was created, along with its skipped transitive dependencies. */
  environmentUnskipService: Scalars['Boolean']['output'];
  /** Agree to the fair use policy for the currently authenticated user */
  fairUseAgree: Scalars['Boolean']['output'];
  /** Add a feature flag for a user */
  featureFlagAdd: Scalars['Boolean']['output'];
  /** Remove a feature flag for a user */
  featureFlagRemove: Scalars['Boolean']['output'];
  /** Creates a short-lived (5-minute) token for opening a shell, file, or network session to a running deployment. */
  generateShellToken: Scalars['String']['output'];
  /** Deploys a GitHub repo */
  githubRepoDeploy: Scalars['String']['output'];
  /** Updates a GitHub repo through the linked template */
  githubRepoUpdate: Scalars['Boolean']['output'];
  /** Join a project using an invite code */
  inviteCodeUse: Project;
  /** Creates a new job application. */
  jobApplicationCreate: Scalars['Boolean']['output'];
  /** Auth a login session for a user */
  loginSessionAuth: Scalars['Boolean']['output'];
  /** Cancel a login session */
  loginSessionCancel: Scalars['Boolean']['output'];
  /** Get a token for a login session if it exists */
  loginSessionConsume?: Maybe<Scalars['String']['output']>;
  /** Start a CLI login session */
  loginSessionCreate: Scalars['String']['output'];
  /** Verify if a login session is valid */
  loginSessionVerify: Scalars['Boolean']['output'];
  /** Marks notification deliveries as read */
  notificationDeliveriesMarkAsRead: Scalars['Boolean']['output'];
  /** Create a new notification rule */
  notificationRuleCreate: NotificationRule;
  /** Delete a notification rule */
  notificationRuleDelete: Scalars['Boolean']['output'];
  /** Update a notification rule */
  notificationRuleUpdate: NotificationRule;
  /** Create an observability dashboard */
  observabilityDashboardCreate: Scalars['Boolean']['output'];
  /** Create an observability monitor for a dashboard item */
  observabilityDashboardMonitorCreate: Scalars['Boolean']['output'];
  /** Remove an observability monitor from a dashboard item */
  observabilityDashboardMonitorRemove: Scalars['Boolean']['output'];
  /** Update an observability monitor for a dashboard item */
  observabilityDashboardMonitorUpdate: Scalars['Boolean']['output'];
  /** Reset an observability dashboard to default dashboard items */
  observabilityDashboardReset: Scalars['Boolean']['output'];
  /** Update an observability dashboard */
  observabilityDashboardUpdate: Scalars['Boolean']['output'];
  /** Deletes a Passkey */
  passkeyDelete: Scalars['Boolean']['output'];
  /** Update the email preferences for a user */
  preferencesUpdate: Preferences;
  /** Rename a private network endpoint. */
  privateNetworkEndpointRename: Scalars['Boolean']['output'];
  /** Claims a project. */
  projectClaim: Project;
  /** Sets whether environments created from now on start with Railway Authentication protecting services that have no setting of their own. Existing environments are unchanged. Requires a workspace admin; turning it on also requires the workspace's Railway Authentication entitlement. */
  projectClearanceDefaultUpdate: Scalars['Boolean']['output'];
  /** Creates a new project. */
  projectCreate: Project;
  /** Deletes a project immediately, with no way to undo. Prefer projectScheduleDelete, which can be cancelled during a 48 hour grace period. */
  projectDelete: Scalars['Boolean']['output'];
  /** Star or unstar a project for the authenticated user. Returns the resulting state. */
  projectFavoriteSet: Scalars['Boolean']['output'];
  /** Add a feature flag for a project */
  projectFeatureFlagAdd: Scalars['Boolean']['output'];
  /** Remove a feature flag for a project */
  projectFeatureFlagRemove: Scalars['Boolean']['output'];
  /** Accept a project invitation using the invite code */
  projectInvitationAccept: ProjectPermission;
  /** Create an invitation for a project */
  projectInvitationCreate: ProjectInvitation;
  /** Delete an invitation for a project */
  projectInvitationDelete: Scalars['Boolean']['output'];
  /** Resend an invitation for a project */
  projectInvitationResend: ProjectInvitation;
  /** Create a 24-hour project invite link, reusing a link created within the last hour */
  projectInviteCodeCreate: InviteCode;
  /** Leave project as currently authenticated user */
  projectLeave: Scalars['Boolean']['output'];
  /** Add a workspace member to a project with a specific role. The user must already be a member of the project's workspace. */
  projectMemberAdd: ProjectMember;
  /** Remove user from a project */
  projectMemberRemove: Array<ProjectMember>;
  /** Change the role for a user within a project */
  projectMemberUpdate: ProjectMember;
  /** Deletes a project with a 48 hour grace period. */
  projectScheduleDelete: Scalars['Boolean']['output'];
  /** Cancel scheduled deletion of a project */
  projectScheduleDeleteCancel: Scalars['Boolean']['output'];
  /** Force delete a scheduled deletion of a project (skips the grace period) */
  projectScheduleDeleteForce: Scalars['Boolean']['output'];
  /** Create a token for a project that has access to a specific environment */
  projectTokenCreate: Scalars['String']['output'];
  /** Delete a project token */
  projectTokenDelete: Scalars['Boolean']['output'];
  /** Transfer a project to a workspace */
  projectTransfer: Scalars['Boolean']['output'];
  /** Confirm the transfer of project ownership */
  projectTransferConfirm: Scalars['Boolean']['output'];
  /** Initiate the transfer of project ownership */
  projectTransferInitiate: Scalars['Boolean']['output'];
  /**
   * Transfer a project to a team
   * @deprecated Use projectTransfer instead
   */
  projectTransferToTeam: Scalars['Boolean']['output'];
  /** Updates a project. */
  projectUpdate: Project;
  /** Deletes a ProviderAuth. */
  providerAuthRemove: Scalars['Boolean']['output'];
  /** Purges the CDN cache for a service. Bumps the edge config's purge epoch so every edge node treats prior cached entries as stale on next request. Idempotent; returns true even if CDN is disabled for the service. */
  purgeServiceCache: Scalars['Boolean']['output'];
  /** Create a DNS record for a Railway domain */
  railwayDomainDnsRecordCreate: RailwayDomainDnsRecord;
  /** Delete a DNS record for a Railway domain */
  railwayDomainDnsRecordDelete: Scalars['Boolean']['output'];
  /** Update a DNS record for a Railway domain */
  railwayDomainDnsRecordUpdate: RailwayDomainDnsRecord;
  /** Stop forwarding every address on this domain, and remove the mail records that delivered them */
  railwayDomainEmailForwardingRemoveAll: RailwayDomainEmailForwardingTeardown;
  /** Forward an address on this domain to an external inbox */
  railwayDomainEmailForwardingRuleCreate: RailwayDomainEmailForwardingRule;
  /** Stop forwarding an address on this domain */
  railwayDomainEmailForwardingRuleDelete: Scalars['Boolean']['output'];
  /** Send a message to a forwarded address so the customer can confirm it delivers. */
  railwayDomainEmailForwardingRuleSendTest: RailwayDomainEmailForwardingRule;
  /** Change where a forwarded address delivers */
  railwayDomainEmailForwardingRuleUpdate: RailwayDomainEmailForwardingRule;
  /** Delegate the domain's authoritative nameservers to an external DNS provider, or reset to Railway defaults by passing an empty list. */
  railwayDomainNameserversSet: RailwayDomainNameservers;
  /** Update a Railway domain's settings */
  railwayDomainUpdate: RailwayDomain;
  /** Generates a new set of recovery codes for the authenticated user. */
  recoveryCodeGenerate: RecoveryCodes;
  /** Validates a recovery code. */
  recoveryCodeValidate: Scalars['Boolean']['output'];
  /** Updates the ReferralInfo for the authenticated user. */
  referralInfoUpdate: ReferralInfo;
  /** Capture a running sandbox's current disk into a reusable, named checkpoint. Synchronous: the checkpoint is ready when this returns. */
  sandboxCheckpointCreate: SandboxCheckpoint;
  /** Delete a sandbox checkpoint. */
  sandboxCheckpointDelete: Scalars['Boolean']['output'];
  /** Rename a sandbox checkpoint. */
  sandboxCheckpointRename: SandboxCheckpoint;
  /** Create a sandbox in an environment. */
  sandboxCreate: Sandbox;
  /** Destroy a sandbox. */
  sandboxDestroy?: Maybe<Sandbox>;
  /**
   * Execute a command inside a running sandbox.
   * @deprecated Use sandbox.exec() in the Railway SDK or `railway sandbox exec` in the CLI.
   */
  sandboxExec: SandboxExecResult;
  /** Copy a running sandbox count times from one moment: its disk is captured once and every copy boots from that capture. Nothing is saved, and the source keeps running. Returns once the copies exist; each reports its own status and failureReason. */
  sandboxFork: Array<Sandbox>;
  /** Extend a sandbox's lifetime. */
  sandboxHeartbeat?: Maybe<Sandbox>;
  /** Build a sandbox template into a bootable checkpoint. */
  sandboxTemplateBuild: SandboxTemplateBuild;
  /** Connect a service to a source */
  serviceConnect: Service;
  /** Creates a new service. */
  serviceCreate: Service;
  /** Deletes a service. */
  serviceDelete: Scalars['Boolean']['output'];
  /** Disconnect a service from a repo */
  serviceDisconnect: Service;
  /** Creates a new service domain. */
  serviceDomainCreate: ServiceDomain;
  /** Deletes a service domain. */
  serviceDomainDelete: Scalars['Boolean']['output'];
  /** Updates a service domain. */
  serviceDomainUpdate: Scalars['Boolean']['output'];
  /**
   * Duplicate a service, including its configuration, variables, and volumes.
   * @deprecated This API route is used only by the CLI. We plan to remove it in a future version. Please use the UI to duplicate services.
   */
  serviceDuplicate: Service;
  /** Add a feature flag for a service */
  serviceFeatureFlagAdd: Scalars['Boolean']['output'];
  /** Remove a feature flag for a service */
  serviceFeatureFlagRemove: Scalars['Boolean']['output'];
  /** Enables or disables auto-deploy for a service instance. */
  serviceInstanceAutoDeployUpdate: ServiceInstanceAutoDeployUpdateResult;
  /** Update the auto-update maintenance window for a service instance, applied immediately (no config staging, no redeploy). Only the schedule changes — the update policy is untouched. */
  serviceInstanceAutoUpdateScheduleUpdate: Scalars['Boolean']['output'];
  /** Skip the next scheduled auto-update for a service instance. Takes effect immediately, with no staged change and no redeploy. The maintenance window and update policy stay as they are. This only delays the next scheduled update. */
  serviceInstanceAutoUpdateSnooze: Scalars['Boolean']['output'];
  /** Undo an active auto-update skip for a service instance, applied immediately (no config staging, no redeploy). The recurring maintenance window and update policy are untouched — the next scheduled occurrence fires normally again. */
  serviceInstanceAutoUpdateSnoozeClear: Scalars['Boolean']['output'];
  /** Sets a service instance's own Railway Authentication setting: on, off, or none (follow the environment's default). Requires a workspace admin; ending up on also requires the workspace's Railway Authentication entitlement and edge caching off. */
  serviceInstanceClearanceUpdate: Scalars['Boolean']['output'];
  /** Deploy a service instance */
  serviceInstanceDeploy: Scalars['Boolean']['output'];
  /** Deploy a service instance. Returns a deployment ID */
  serviceInstanceDeployV2: Scalars['String']['output'];
  /** Update the resource limits for a service instance */
  serviceInstanceLimitsUpdate: Scalars['Boolean']['output'];
  /** Redeploy a service instance */
  serviceInstanceRedeploy: Scalars['Boolean']['output'];
  /** Update a service instance */
  serviceInstanceUpdate: Scalars['Boolean']['output'];
  /** Dismiss a pending database security update and cancel its scheduled redeploy. */
  serviceInstanceVulnRemediationDismiss: Scalars['Boolean']['output'];
  /** Apply a pending database security update now (backup, then redeploy). Returns the new deployment id. */
  serviceInstanceVulnRemediationPatchNow: Scalars['String']['output'];
  /** Makes an ordinary service a Website (kind WEBSITE) and redeploys it in every environment where it has a deployment. A Website can't be made an ordinary service (kind null) yet. Returns false when the service already has that kind. */
  serviceKindUpdate: Scalars['Boolean']['output'];
  /** Remove the upstream URL from all service instances for this service */
  serviceRemoveUpstreamUrl: Service;
  /** Record that a workspace admin confirms subsequent deployments will exclude the content named in this notice, lifting its persistent takedown restriction. any other restriction on the service, and any other outstanding takedown, still applies. It permits a subsequent deployment; it does not restore an earlier one, and it is not Railway verifying the removal. */
  serviceTakedownAcknowledge: ServiceTakedownAcknowledgment;
  /** Updates a service. */
  serviceUpdate: Service;
  /** Deletes a session. */
  sessionDelete: Scalars['Boolean']['output'];
  /** Enables or disables Under Attack Mode for a service. While enabled, the edge serves a browser challenge to unverified visitors of the service's edge-routed domains; non-browser clients (APIs, webhooks) without a clearance cookie are rejected with a 429. Optionally time-boxed via durationSeconds, after which the mode disarms automatically. */
  setServiceUnderAttackMode: EdgeConfig;
  /** Track setup agent lifecycle events from the Railway CLI */
  setupAgentEventTrack: Scalars['Boolean']['output'];
  /** Configure a shared variable. */
  sharedVariableConfigure: Variable;
  /** Register a new signal for an owner scope. */
  signalCreate: Signal;
  /** Change a signal's canonical default (production floor). */
  signalDefaultSet: Signal;
  /** Delete a signal and its audit log. */
  signalDelete: Signal;
  /** Replace a signal's type and default, clearing all rules. Destructive — intended for CLI --force re-type. */
  signalReplace: Signal;
  /** Restore a signal to the snapshot captured before a change (reads prevState from the target change row). */
  signalRollback: Signal;
  /** Attach or replace a rule on a signal. Matching rules must agree at resolution time or the default is returned. */
  signalRuleSet: Signal;
  /** Remove a rule from a signal. */
  signalRuleUnset: Signal;
  /** Creates a new SSH public key. When workspaceId is provided (or omitted under a workspace-scoped API token, in which case it defaults to the token's workspace), the key is owned by the workspace and can be used by anyone authenticating as that workspace via native SSH; requires workspace ADMIN access. Otherwise the key is owned by the authenticated user. */
  sshPublicKeyCreate: SshPublicKey;
  /** Deletes an SSH public key. */
  sshPublicKeyDelete: Scalars['Boolean']['output'];
  /** Approve an SSH signup: register the offered SSH key on the authenticated account so the agent is recognized. When the key owns an anonymous trial box, claims that trial into workspaceId and re-owns the key. */
  sshSignupApprove: Scalars['Boolean']['output'];
  /**
   * Creates a new TCP proxy for a service instance.
   * @deprecated Use staged changes and apply them. Creating a TCP proxy with this endpoint requires you to redeploy the service for it to be active.
   */
  tcpProxyCreate: TcpProxy;
  /** Deletes a TCP proxy by id */
  tcpProxyDelete: Scalars['Boolean']['output'];
  /** Duplicates an existing template */
  templateClone: Template;
  /** Deletes a template. */
  templateDelete: Scalars['Boolean']['output'];
  /**
   * Deploys a template.
   * @deprecated Deprecated in favor of templateDeployV2
   */
  templateDeploy: TemplateDeployPayload;
  /** Deploys a template using the serialized template config */
  templateDeployV2: TemplateDeployPayload;
  /** Generate a template for a project */
  templateGenerate: Template;
  /** Publishes a template. */
  templatePublish: Template;
  /** Reverts an HA cluster to standalone mode using template metadata to derive variables to remove */
  templateRevert: TemplateDeployPayload;
  /** Ejects a service from the template and creates a new repo in the provided org. */
  templateServiceSourceEject: Scalars['Boolean']['output'];
  /** Unpublishes a template. */
  templateUnpublish: Scalars['Boolean']['output'];
  /** Sets the default size (in MB) for a volume mount in a template's config. New volumes created when the template is deployed are provisioned at this size, clamped to the deployer's plan maximum. Pass sizeMB: null to clear the pre-size and fall back to the plan default. Editing a template requires maintainer access. */
  templateVolumeUpdate: Template;
  /** Create a new trusted domain for this workspace */
  trustedDomainCreate: TrustedDomain;
  /** Delete a trusted domain */
  trustedDomainDelete: Scalars['Boolean']['output'];
  /** Check the DNS record for a workspace email domain */
  trustedDomainRetriggerVerification?: Maybe<TrustedDomain>;
  /** Update the automatic joining policy for a workspace email domain */
  trustedDomainUpdate: TrustedDomain;
  /** Setup 2FA authorization for authenticated user. */
  twoFactorInfoCreate: RecoveryCodes;
  /** Deletes the TwoFactorInfo for the authenticated user. */
  twoFactorInfoDelete: Scalars['Boolean']['output'];
  /** Generates the 2FA app secret for the authenticated user. */
  twoFactorInfoSecret: TwoFactorInfoSecret;
  /** Validates the token for a 2FA action or for a login request. */
  twoFactorInfoValidate: Scalars['Boolean']['output'];
  /** Updates the edge config (caching settings) for a service. */
  updateServiceEdgeConfig: EdgeConfig;
  /** Replaces the service's edge rules (whole-section replace; null clears). Rules are boolean expressions over request attributes plus one action (block/allow/challenge/redirect/cache_override), evaluated at the edge before requests reach the service. The ruleset is validated server-side; invalid rulesets are rejected with per-rule diagnostics and nothing is written. Rules without an id get a server-assigned stable `rul_` id. */
  updateServiceEdgeRules: EdgeConfig;
  /** Generate a Slack channel for a workspace */
  upsertSlackChannel: Scalars['Boolean']['output'];
  /** Remove the usage limit for a customer */
  usageLimitRemove: Scalars['Boolean']['output'];
  /** Set the usage limit for a customer */
  usageLimitSet: Scalars['Boolean']['output'];
  /**
   * Unsubscribe from the Beta program.
   * @deprecated Use featureFlagRemove with PRIORITY_BOARDING.
   */
  userBetaLeave: Scalars['Boolean']['output'];
  /** Delete the currently authenticated user */
  userDelete: Scalars['Boolean']['output'];
  /** Disconnect your Railway account from Discord. */
  userDiscordDisconnect: Scalars['Boolean']['output'];
  /**
   * Remove a flag on the user.
   * @deprecated Use featureFlagRemove with PRIORITY_BOARDING. BETA leaves Priority Boarding.
   */
  userFlagsRemove: Scalars['Boolean']['output'];
  /**
   * Set flags on the authenticated user.
   * @deprecated Use featureFlagAdd with PRIORITY_BOARDING. BETA joins Priority Boarding.
   */
  userFlagsSet: Scalars['Boolean']['output'];
  /** Updates the profile for the authenticated user */
  userProfileUpdate: Scalars['Boolean']['output'];
  /** Update date of TermsAgreedOn */
  userTermsUpdate?: Maybe<User>;
  /** Upserts a collection of variables. */
  variableCollectionUpsert: Scalars['Boolean']['output'];
  /** Deletes a variable. */
  variableDelete: Scalars['Boolean']['output'];
  /** Upserts a variable. */
  variableUpsert: Scalars['Boolean']['output'];
  /** Create a persistent volume in a project */
  volumeCreate: Volume;
  /** Delete a persistent volume in a project */
  volumeDelete: Scalars['Boolean']['output'];
  /** Create backup of a volume instance */
  volumeInstanceBackupCreate: WorkflowId;
  /** Deletes volume instance backup */
  volumeInstanceBackupDelete: WorkflowId;
  /** Removes backup expiration date */
  volumeInstanceBackupLock: Scalars['Boolean']['output'];
  /** Restore a volume instance from a backup */
  volumeInstanceBackupRestore: WorkflowId;
  /** Manage schedule for backups of a volume instance */
  volumeInstanceBackupScheduleUpdate: Scalars['Boolean']['output'];
  /** Point-in-time restore. Creates a brand-new database service in the project, recovered to the target timestamp from the source service's backup history. The source service stays online and untouched. */
  volumeInstancePITRRestore: WorkflowId;
  /** Update a volume instance. If no environmentId is provided, all volume instances for the volume will be updated. */
  volumeInstanceUpdate: Scalars['Boolean']['output'];
  /** Update a persistent volume in a project */
  volumeUpdate: Volume;
  /** Test a webhook URL by sending a sample payload. Returns the HTTP status code. Custom headers come from `headers`, plus the stored headers of `notificationRuleId` for names not passed. */
  webhookTest: Scalars['Int']['output'];
  /** Revokes an API token scoped to a workspace. Requires workspace admin access. */
  workspaceApiTokenDelete: Scalars['Boolean']['output'];
  /** Delete a workspace and all data associated with it */
  workspaceDelete: Scalars['Boolean']['output'];
  /** Get an invite code for a workspace and role */
  workspaceInviteCodeCreate: Scalars['String']['output'];
  /** Use an invite code to join a workspace */
  workspaceInviteCodeUse: Workspace;
  /** Leave a workspace */
  workspaceLeave: Scalars['Boolean']['output'];
  /** Changes a user workspace permissions. */
  workspacePermissionChange: Scalars['Boolean']['output'];
  /** Add a deploy source to a workspace policy allowlist. */
  workspacePolicyDeploySourceAllowlistAdd: WorkspacePolicyDeploySourceAllowlist;
  /** Remove a deploy source from a workspace policy allowlist. */
  workspacePolicyDeploySourceAllowlistRemove: Scalars['Boolean']['output'];
  /** Enable or disable a workspace policy. Enterprise workspaces only. */
  workspacePolicyItemUpdate: Scalars['Boolean']['output'];
  /** Control whether non-admin project visibility is restricted to access groups and direct project permissions. */
  workspaceSetRestrictProjectVisibilityToGroups: Scalars['Boolean']['output'];
  /** Enable or disable 2FA enforcement for a workspace */
  workspaceTwoFactorEnforcementUpdate: Scalars['Boolean']['output'];
  /** Update a workspace by id */
  workspaceUpdate: Scalars['Boolean']['output'];
  /** Generate a Slack channel for a workspace */
  workspaceUpsertSlackChannel: Scalars['Boolean']['output'];
  /** Invite a user by email to a workspace */
  workspaceUserInvite: Scalars['Boolean']['output'];
  /** Remove a user from a workspace */
  workspaceUserRemove: Scalars['Boolean']['output'];
  /** Claim a build requested from @RailwayAgent on X into workspaceId. The caller's connected X account must be the one that requested it. */
  xAgentProjectClaim: XAgentClaimResult;
};


export type MutationAccessGroupCreateArgs = {
  input: AccessGroupCreateInput;
};


export type MutationAccessGroupDeleteArgs = {
  id: Scalars['String']['input'];
};


export type MutationAccessGroupMemberAddArgs = {
  input: AccessGroupMemberInput;
};


export type MutationAccessGroupMemberRemoveArgs = {
  input: AccessGroupMemberInput;
};


export type MutationAccessGroupProjectAttachArgs = {
  input: AccessGroupProjectInput;
};


export type MutationAccessGroupProjectDetachArgs = {
  input: AccessGroupProjectInput;
};


export type MutationAccessGroupUpdateArgs = {
  id: Scalars['String']['input'];
  input: AccessGroupUpdateInput;
};


export type MutationAgentDashboardFeedbackCreateArgs = {
  input: AgentDashboardFeedbackInput;
};


export type MutationAgentUsageLimitSetArgs = {
  input: AgentUsageLimitSetInput;
};


export type MutationApiTokenCreateArgs = {
  input: ApiTokenCreateInput;
};


export type MutationApiTokenDeleteArgs = {
  id: Scalars['String']['input'];
};


export type MutationBaseEnvironmentOverrideArgs = {
  id: Scalars['String']['input'];
  input: BaseEnvironmentOverrideInput;
};


export type MutationBotScopeBindingRemoveArgs = {
  id: Scalars['String']['input'];
};


export type MutationBucketCreateArgs = {
  input: BucketCreateInput;
};


export type MutationBucketCredentialsResetArgs = {
  bucketId: Scalars['String']['input'];
  environmentId: Scalars['String']['input'];
  projectId: Scalars['String']['input'];
  readOnly?: InputMaybe<Scalars['Boolean']['input']>;
  redeployDependents?: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationBucketUpdateArgs = {
  id: Scalars['String']['input'];
  input: BucketUpdateInput;
};


export type MutationCancelPitrHaWorkflowArgs = {
  environmentId: Scalars['String']['input'];
  rootServiceId: Scalars['String']['input'];
};


export type MutationCanvasViewMergeArgs = {
  sourceEnvironmentId: Scalars['String']['input'];
  targetEnvironmentId: Scalars['String']['input'];
};


export type MutationClearPitrHaWorkflowProgressArgs = {
  environmentId: Scalars['String']['input'];
  rootServiceId: Scalars['String']['input'];
};


export type MutationClearanceTokenCreateArgs = {
  input: ClearanceTokenCreateInput;
};


export type MutationClearanceTokenRevokeArgs = {
  id: Scalars['String']['input'];
};


export type MutationCliAuthEventTrackArgs = {
  input: CliAuthEventTrackInput;
};


export type MutationCliEventTrackArgs = {
  input: CliEventTrackInput;
};


export type MutationCloudAgentArchiveArgs = {
  id: Scalars['ID']['input'];
};


export type MutationCloudAgentCheckpointCreateArgs = {
  id: Scalars['ID']['input'];
  name?: InputMaybe<Scalars['String']['input']>;
};


export type MutationCloudAgentCheckpointDeleteArgs = {
  id: Scalars['ID']['input'];
};


export type MutationCloudAgentCreateArgs = {
  input: CloudAgentCreateInput;
};


export type MutationCloudAgentDeleteArgs = {
  id: Scalars['ID']['input'];
};


export type MutationCloudAgentDeployArgs = {
  id: Scalars['ID']['input'];
  path?: InputMaybe<Scalars['String']['input']>;
  regions?: InputMaybe<Scalars['JSON']['input']>;
  serviceName?: InputMaybe<Scalars['String']['input']>;
};


export type MutationCloudAgentExperienceReportArgs = {
  input: CloudAgentExperienceReportInput;
};


export type MutationCloudAgentFeedbackCreateArgs = {
  input: CloudAgentFeedbackInput;
};


export type MutationCloudAgentForkArgs = {
  id: Scalars['ID']['input'];
  name?: InputMaybe<Scalars['String']['input']>;
  prompt?: InputMaybe<Scalars['String']['input']>;
  sessionId?: InputMaybe<Scalars['String']['input']>;
  variables?: InputMaybe<Scalars['JSON']['input']>;
};


export type MutationCloudAgentHarnessTokenArgs = {
  environmentId: Scalars['String']['input'];
  id: Scalars['ID']['input'];
};


export type MutationCloudAgentMarkSeenArgs = {
  cloudAgentId: Scalars['ID']['input'];
  sessionId?: InputMaybe<Scalars['String']['input']>;
};


export type MutationCloudAgentOutputNameArgs = {
  ask: Scalars['String']['input'];
  chatName?: InputMaybe<Scalars['String']['input']>;
  cloudAgentId: Scalars['ID']['input'];
  plan?: InputMaybe<Array<Scalars['String']['input']>>;
  reply?: InputMaybe<Scalars['String']['input']>;
  sessionId: Scalars['String']['input'];
  turnKey: Scalars['String']['input'];
};


export type MutationCloudAgentScratchpadCreateArgs = {
  input: CloudAgentScratchpadCreateInput;
};


export type MutationCloudAgentScratchpadPromoteArgs = {
  id: Scalars['String']['input'];
  name?: InputMaybe<Scalars['String']['input']>;
};


export type MutationCloudAgentSessionRenameArgs = {
  cloudAgentId: Scalars['ID']['input'];
  sessionId: Scalars['String']['input'];
  title: Scalars['String']['input'];
};


export type MutationCloudAgentSleepArgs = {
  id: Scalars['ID']['input'];
};


export type MutationCloudAgentStateReportArgs = {
  input: CloudAgentStateReportInput;
};


export type MutationCloudAgentTaskCancelArgs = {
  taskId: Scalars['String']['input'];
};


export type MutationCloudAgentTaskDispatchArgs = {
  input: CloudAgentTaskDispatchInput;
};


export type MutationCloudAgentTaskPublishArgs = {
  taskId: Scalars['String']['input'];
};


export type MutationCloudAgentTaskRecoverArgs = {
  cloudAgentId: Scalars['String']['input'];
  sessionId: Scalars['String']['input'];
};


export type MutationCloudAgentTaskRespondArgs = {
  input: CloudAgentTaskRespondInput;
};


export type MutationCloudAgentUnarchiveArgs = {
  id: Scalars['ID']['input'];
};


export type MutationCloudAgentWakeArgs = {
  id: Scalars['ID']['input'];
};


export type MutationCustomDomainCreateArgs = {
  input: CustomDomainCreateInput;
};


export type MutationCustomDomainDeleteArgs = {
  id: Scalars['String']['input'];
};


export type MutationCustomDomainIssueCertificateArgs = {
  id: Scalars['String']['input'];
};


export type MutationCustomDomainUpdateArgs = {
  environmentId: Scalars['String']['input'];
  id: Scalars['String']['input'];
  targetPort?: InputMaybe<Scalars['Int']['input']>;
};


export type MutationCustomerCreateFreePlanSubscriptionArgs = {
  id: Scalars['String']['input'];
};


export type MutationCustomerTogglePayoutsToCreditsArgs = {
  customerId: Scalars['String']['input'];
  input: CustomerTogglePayoutsToCreditsInput;
};


export type MutationDatabasePasswordResetArgs = {
  input: DatabasePasswordResetInput;
};


export type MutationDeploymentApproveArgs = {
  id: Scalars['String']['input'];
};


export type MutationDeploymentCancelArgs = {
  id: Scalars['String']['input'];
};


export type MutationDeploymentInstanceExecutionCreateArgs = {
  input: DeploymentInstanceExecutionCreateInput;
};


export type MutationDeploymentRedeployArgs = {
  id: Scalars['String']['input'];
  usePreviousImageTag?: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationDeploymentRemoveArgs = {
  id: Scalars['String']['input'];
};


export type MutationDeploymentRestartArgs = {
  id: Scalars['String']['input'];
};


export type MutationDeploymentRollbackArgs = {
  id: Scalars['String']['input'];
};


export type MutationDeploymentSleepArgs = {
  id: Scalars['String']['input'];
};


export type MutationDeploymentStopArgs = {
  id: Scalars['String']['input'];
};


export type MutationDeploymentTriggerCreateArgs = {
  input: DeploymentTriggerCreateInput;
};


export type MutationDeploymentTriggerDeleteArgs = {
  id: Scalars['String']['input'];
};


export type MutationDeploymentTriggerUpdateArgs = {
  id: Scalars['String']['input'];
  input: DeploymentTriggerUpdateInput;
};


export type MutationDevNewLandingTargetSetArgs = {
  cloudAgentId: Scalars['ID']['input'];
};


export type MutationDisablePitrForHaClusterArgs = {
  input: DisablePitrForHaClusterInput;
};


export type MutationDisableServiceCdnArgs = {
  input: DisableServiceCdnInput;
};


export type MutationDockerComposeImportArgs = {
  environmentId: Scalars['String']['input'];
  projectId: Scalars['String']['input'];
  skipStagingPatch?: InputMaybe<Scalars['Boolean']['input']>;
  yaml: Scalars['String']['input'];
};


export type MutationEgressGatewayAssociationCreateArgs = {
  input: EgressGatewayCreateInput;
};


export type MutationEgressGatewayAssociationsClearArgs = {
  input: EgressGatewayServiceTargetInput;
};


export type MutationEgressGatewayHaMigrationPreviewArgs = {
  input: EgressGatewayServiceTargetInput;
};


export type MutationEgressGatewayRollbackFromHaArgs = {
  input: EgressGatewayServiceTargetInput;
};


export type MutationEgressGatewayUpgradeToHaArgs = {
  input: EgressGatewayServiceTargetInput;
};


export type MutationEmailChangeConfirmArgs = {
  nonce: Scalars['String']['input'];
};


export type MutationEmailChangeInitiateArgs = {
  newEmail: Scalars['String']['input'];
};


export type MutationEnablePitrForHaClusterArgs = {
  input: EnablePitrForHaClusterInput;
};


export type MutationEnableServiceCdnArgs = {
  input: EnableServiceCdnInput;
};


export type MutationEnvironmentApplyChangeSetArgs = {
  baseConfigEtag?: InputMaybe<Scalars['String']['input']>;
  commitMessage?: InputMaybe<Scalars['String']['input']>;
  environmentId: Scalars['String']['input'];
  input: Scalars['JSON']['input'];
  waitForCompletion?: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationEnvironmentClearanceDefaultUpdateArgs = {
  input: EnvironmentClearanceDefaultUpdateInput;
};


export type MutationEnvironmentConfigPlanCommentUpsertArgs = {
  input: EnvironmentConfigPlanCommentUpsertInput;
};


export type MutationEnvironmentCreateArgs = {
  input: EnvironmentCreateInput;
};


export type MutationEnvironmentDeleteArgs = {
  id: Scalars['String']['input'];
};


export type MutationEnvironmentIacPartialReleaseArgs = {
  baseConfigEtag?: InputMaybe<Scalars['String']['input']>;
  environmentId: Scalars['String']['input'];
  partial: Scalars['String']['input'];
  resources?: InputMaybe<Array<Scalars['String']['input']>>;
};


export type MutationEnvironmentIacPartialTransferArgs = {
  baseConfigEtag?: InputMaybe<Scalars['String']['input']>;
  environmentId: Scalars['String']['input'];
  fromPartial: Scalars['String']['input'];
  resources?: InputMaybe<Array<Scalars['String']['input']>>;
  toPartial: Scalars['String']['input'];
};


export type MutationEnvironmentPatchCommitArgs = {
  commitMessage?: InputMaybe<Scalars['String']['input']>;
  environmentId: Scalars['String']['input'];
  patch?: InputMaybe<Scalars['EnvironmentConfig']['input']>;
  skipDeploys?: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationEnvironmentPatchCommitStagedArgs = {
  commitMessage?: InputMaybe<Scalars['String']['input']>;
  environmentId: Scalars['String']['input'];
  skipDeploys?: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationEnvironmentPatchDismissFailureArgs = {
  patchId: Scalars['String']['input'];
};


export type MutationEnvironmentPatchRestageArgs = {
  patchId: Scalars['String']['input'];
};


export type MutationEnvironmentPreviewChangeSetArgs = {
  environmentId: Scalars['String']['input'];
  input: Scalars['JSON']['input'];
};


export type MutationEnvironmentRenameArgs = {
  id: Scalars['String']['input'];
  input: EnvironmentRenameInput;
};


export type MutationEnvironmentStageChangesArgs = {
  environmentId: Scalars['String']['input'];
  input: Scalars['EnvironmentConfig']['input'];
  merge?: InputMaybe<Scalars['Boolean']['input']>;
};


export type MutationEnvironmentTriggersDeployArgs = {
  input: EnvironmentTriggersDeployInput;
};


export type MutationEnvironmentUnskipServiceArgs = {
  environmentId: Scalars['String']['input'];
  serviceId: Scalars['String']['input'];
};


export type MutationFairUseAgreeArgs = {
  agree: Scalars['Boolean']['input'];
};


export type MutationFeatureFlagAddArgs = {
  input: FeatureFlagToggleInput;
};


export type MutationFeatureFlagRemoveArgs = {
  input: FeatureFlagToggleInput;
};


export type MutationGenerateShellTokenArgs = {
  input: ShellTokenInput;
};


export type MutationGithubRepoDeployArgs = {
  input: GitHubRepoDeployInput;
};


export type MutationGithubRepoUpdateArgs = {
  input: GitHubRepoUpdateInput;
};


export type MutationInviteCodeUseArgs = {
  code: Scalars['String']['input'];
};


export type MutationJobApplicationCreateArgs = {
  input: JobApplicationCreateInput;
  resume: Scalars['Upload']['input'];
};


export type MutationLoginSessionAuthArgs = {
  input: LoginSessionAuthInput;
};


export type MutationLoginSessionCancelArgs = {
  code: Scalars['String']['input'];
};


export type MutationLoginSessionConsumeArgs = {
  code: Scalars['String']['input'];
};


export type MutationLoginSessionVerifyArgs = {
  code: Scalars['String']['input'];
};


export type MutationNotificationDeliveriesMarkAsReadArgs = {
  deliveryIds: Array<Scalars['String']['input']>;
};


export type MutationNotificationRuleCreateArgs = {
  input: CreateNotificationRuleInput;
};


export type MutationNotificationRuleDeleteArgs = {
  id: Scalars['String']['input'];
};


export type MutationNotificationRuleUpdateArgs = {
  id: Scalars['String']['input'];
  input: UpdateNotificationRuleInput;
};


export type MutationObservabilityDashboardCreateArgs = {
  input: ObservabilityDashboardCreateInput;
};


export type MutationObservabilityDashboardMonitorCreateArgs = {
  dashboardItemId: Scalars['String']['input'];
  input: ObservabilityDashboardMonitorCreateInput;
};


export type MutationObservabilityDashboardMonitorRemoveArgs = {
  id: Scalars['String']['input'];
};


export type MutationObservabilityDashboardMonitorUpdateArgs = {
  id: Scalars['String']['input'];
  input: ObservabilityDashboardMonitorUpdateInput;
};


export type MutationObservabilityDashboardResetArgs = {
  id: Scalars['String']['input'];
};


export type MutationObservabilityDashboardUpdateArgs = {
  id: Scalars['String']['input'];
  input: Array<ObservabilityDashboardUpdateInput>;
  revision?: InputMaybe<Scalars['String']['input']>;
};


export type MutationPasskeyDeleteArgs = {
  id: Scalars['String']['input'];
};


export type MutationPreferencesUpdateArgs = {
  input: PreferencesUpdateData;
};


export type MutationPrivateNetworkEndpointRenameArgs = {
  dnsName: Scalars['String']['input'];
  id: Scalars['String']['input'];
  privateNetworkId: Scalars['String']['input'];
};


export type MutationProjectClaimArgs = {
  id: Scalars['String']['input'];
  workspaceId: Scalars['String']['input'];
};


export type MutationProjectClearanceDefaultUpdateArgs = {
  input: ProjectClearanceDefaultUpdateInput;
};


export type MutationProjectCreateArgs = {
  input: ProjectCreateInput;
};


export type MutationProjectDeleteArgs = {
  id: Scalars['String']['input'];
};


export type MutationProjectFavoriteSetArgs = {
  favorite: Scalars['Boolean']['input'];
  projectId: Scalars['String']['input'];
};


export type MutationProjectFeatureFlagAddArgs = {
  input: ProjectFeatureFlagToggleInput;
};


export type MutationProjectFeatureFlagRemoveArgs = {
  input: ProjectFeatureFlagToggleInput;
};


export type MutationProjectInvitationAcceptArgs = {
  code: Scalars['String']['input'];
};


export type MutationProjectInvitationCreateArgs = {
  id: Scalars['String']['input'];
  input: ProjectInvitee;
};


export type MutationProjectInvitationDeleteArgs = {
  id: Scalars['String']['input'];
};


export type MutationProjectInvitationResendArgs = {
  id: Scalars['String']['input'];
};


export type MutationProjectInviteCodeCreateArgs = {
  projectId: Scalars['String']['input'];
  role: ProjectRole;
};


export type MutationProjectLeaveArgs = {
  id: Scalars['String']['input'];
};


export type MutationProjectMemberAddArgs = {
  input: ProjectMemberAddInput;
};


export type MutationProjectMemberRemoveArgs = {
  input: ProjectMemberRemoveInput;
};


export type MutationProjectMemberUpdateArgs = {
  input: ProjectMemberUpdateInput;
};


export type MutationProjectScheduleDeleteArgs = {
  id: Scalars['String']['input'];
};


export type MutationProjectScheduleDeleteCancelArgs = {
  id: Scalars['String']['input'];
};


export type MutationProjectScheduleDeleteForceArgs = {
  id: Scalars['String']['input'];
};


export type MutationProjectTokenCreateArgs = {
  input: ProjectTokenCreateInput;
};


export type MutationProjectTokenDeleteArgs = {
  id: Scalars['String']['input'];
};


export type MutationProjectTransferArgs = {
  input: ProjectTransferInput;
  projectId: Scalars['String']['input'];
};


export type MutationProjectTransferConfirmArgs = {
  input: ProjectTransferConfirmInput;
};


export type MutationProjectTransferInitiateArgs = {
  input: ProjectTransferInitiateInput;
};


export type MutationProjectTransferToTeamArgs = {
  id: Scalars['String']['input'];
  input: ProjectTransferToTeamInput;
};


export type MutationProjectUpdateArgs = {
  id: Scalars['String']['input'];
  input: ProjectUpdateInput;
};


export type MutationProviderAuthRemoveArgs = {
  id: Scalars['String']['input'];
};


export type MutationPurgeServiceCacheArgs = {
  input: PurgeServiceCacheInput;
};


export type MutationRailwayDomainDnsRecordCreateArgs = {
  input: RailwayDomainDnsRecordCreateInput;
};


export type MutationRailwayDomainDnsRecordDeleteArgs = {
  input: RailwayDomainDnsRecordDeleteInput;
};


export type MutationRailwayDomainDnsRecordUpdateArgs = {
  input: RailwayDomainDnsRecordUpdateInput;
};


export type MutationRailwayDomainEmailForwardingRemoveAllArgs = {
  input: RailwayDomainEmailForwardingRemoveAllInput;
};


export type MutationRailwayDomainEmailForwardingRuleCreateArgs = {
  input: RailwayDomainEmailForwardingRuleCreateInput;
};


export type MutationRailwayDomainEmailForwardingRuleDeleteArgs = {
  input: RailwayDomainEmailForwardingRuleDeleteInput;
};


export type MutationRailwayDomainEmailForwardingRuleSendTestArgs = {
  input: RailwayDomainEmailForwardingRuleTestInput;
};


export type MutationRailwayDomainEmailForwardingRuleUpdateArgs = {
  input: RailwayDomainEmailForwardingRuleUpdateInput;
};


export type MutationRailwayDomainNameserversSetArgs = {
  input: RailwayDomainNameserversSetInput;
};


export type MutationRailwayDomainUpdateArgs = {
  input: RailwayDomainUpdateInput;
};


export type MutationRecoveryCodeValidateArgs = {
  input: RecoveryCodeValidateInput;
};


export type MutationReferralInfoUpdateArgs = {
  input: ReferralInfoUpdateInput;
};


export type MutationSandboxCheckpointCreateArgs = {
  environmentId: Scalars['String']['input'];
  name: Scalars['String']['input'];
  sandboxId: Scalars['String']['input'];
};


export type MutationSandboxCheckpointDeleteArgs = {
  environmentId: Scalars['String']['input'];
  id: Scalars['ID']['input'];
};


export type MutationSandboxCheckpointRenameArgs = {
  environmentId: Scalars['String']['input'];
  id: Scalars['ID']['input'];
  name: Scalars['String']['input'];
};


export type MutationSandboxCreateArgs = {
  input: SandboxCreateInput;
};


export type MutationSandboxDestroyArgs = {
  environmentId: Scalars['String']['input'];
  id: Scalars['String']['input'];
};


export type MutationSandboxExecArgs = {
  command: Scalars['String']['input'];
  environmentId: Scalars['String']['input'];
  id: Scalars['String']['input'];
  timeoutSec?: InputMaybe<Scalars['Int']['input']>;
};


export type MutationSandboxForkArgs = {
  input: SandboxForkInput;
};


export type MutationSandboxHeartbeatArgs = {
  environmentId: Scalars['String']['input'];
  id: Scalars['String']['input'];
};


export type MutationSandboxTemplateBuildArgs = {
  environmentId: Scalars['String']['input'];
  input: SandboxTemplateInput;
};


export type MutationServiceConnectArgs = {
  id: Scalars['String']['input'];
  input: ServiceConnectInput;
};


export type MutationServiceCreateArgs = {
  input: ServiceCreateInput;
};


export type MutationServiceDeleteArgs = {
  environmentId?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['String']['input'];
};


export type MutationServiceDisconnectArgs = {
  id: Scalars['String']['input'];
};


export type MutationServiceDomainCreateArgs = {
  input: ServiceDomainCreateInput;
};


export type MutationServiceDomainDeleteArgs = {
  id: Scalars['String']['input'];
};


export type MutationServiceDomainUpdateArgs = {
  input: ServiceDomainUpdateInput;
};


export type MutationServiceDuplicateArgs = {
  environmentId: Scalars['String']['input'];
  serviceId: Scalars['String']['input'];
};


export type MutationServiceFeatureFlagAddArgs = {
  input: ServiceFeatureFlagToggleInput;
};


export type MutationServiceFeatureFlagRemoveArgs = {
  input: ServiceFeatureFlagToggleInput;
};


export type MutationServiceInstanceAutoDeployUpdateArgs = {
  input: ServiceInstanceAutoDeployUpdateInput;
};


export type MutationServiceInstanceAutoUpdateScheduleUpdateArgs = {
  environmentId: Scalars['String']['input'];
  schedule: Array<AutoUpdateScheduleWindowInput>;
  serviceId: Scalars['String']['input'];
};


export type MutationServiceInstanceAutoUpdateSnoozeArgs = {
  environmentId: Scalars['String']['input'];
  serviceId: Scalars['String']['input'];
  snoozeDays?: InputMaybe<Scalars['Int']['input']>;
};


export type MutationServiceInstanceAutoUpdateSnoozeClearArgs = {
  environmentId: Scalars['String']['input'];
  serviceId: Scalars['String']['input'];
};


export type MutationServiceInstanceClearanceUpdateArgs = {
  input: ServiceInstanceClearanceUpdateInput;
};


export type MutationServiceInstanceDeployArgs = {
  commitSha?: InputMaybe<Scalars['String']['input']>;
  environmentId: Scalars['String']['input'];
  latestCommit?: InputMaybe<Scalars['Boolean']['input']>;
  serviceId: Scalars['String']['input'];
};


export type MutationServiceInstanceDeployV2Args = {
  commitSha?: InputMaybe<Scalars['String']['input']>;
  environmentId: Scalars['String']['input'];
  serviceId: Scalars['String']['input'];
};


export type MutationServiceInstanceLimitsUpdateArgs = {
  input: ServiceInstanceLimitsUpdateInput;
};


export type MutationServiceInstanceRedeployArgs = {
  environmentId: Scalars['String']['input'];
  serviceId: Scalars['String']['input'];
};


export type MutationServiceInstanceUpdateArgs = {
  environmentId?: InputMaybe<Scalars['String']['input']>;
  input: ServiceInstanceUpdateInput;
  serviceId: Scalars['String']['input'];
};


export type MutationServiceInstanceVulnRemediationDismissArgs = {
  environmentId: Scalars['String']['input'];
  serviceId: Scalars['String']['input'];
};


export type MutationServiceInstanceVulnRemediationPatchNowArgs = {
  environmentId: Scalars['String']['input'];
  serviceId: Scalars['String']['input'];
};


export type MutationServiceKindUpdateArgs = {
  input: ServiceKindUpdateInput;
};


export type MutationServiceRemoveUpstreamUrlArgs = {
  id: Scalars['String']['input'];
};


export type MutationServiceTakedownAcknowledgeArgs = {
  input: TakedownAcknowledgeInput;
};


export type MutationServiceUpdateArgs = {
  id: Scalars['String']['input'];
  input: ServiceUpdateInput;
};


export type MutationSessionDeleteArgs = {
  id: Scalars['String']['input'];
};


export type MutationSetServiceUnderAttackModeArgs = {
  input: SetServiceUnderAttackModeInput;
};


export type MutationSetupAgentEventTrackArgs = {
  input: SetupAgentEventTrackInput;
};


export type MutationSharedVariableConfigureArgs = {
  input: SharedVariableConfigureInput;
};


export type MutationSignalCreateArgs = {
  input: SignalCreateInput;
};


export type MutationSignalDefaultSetArgs = {
  input: SignalDefaultSetInput;
};


export type MutationSignalDeleteArgs = {
  input: SignalDeleteInput;
};


export type MutationSignalReplaceArgs = {
  input: SignalReplaceInput;
};


export type MutationSignalRollbackArgs = {
  input: SignalRollbackInput;
};


export type MutationSignalRuleSetArgs = {
  input: SignalRuleSetInput;
};


export type MutationSignalRuleUnsetArgs = {
  input: SignalRuleUnsetInput;
};


export type MutationSshPublicKeyCreateArgs = {
  input: SshPublicKeyCreateInput;
};


export type MutationSshPublicKeyDeleteArgs = {
  id: Scalars['String']['input'];
};


export type MutationSshSignupApproveArgs = {
  code: Scalars['String']['input'];
  workspaceId?: InputMaybe<Scalars['String']['input']>;
};


export type MutationTcpProxyCreateArgs = {
  input: TcpProxyCreateInput;
};


export type MutationTcpProxyDeleteArgs = {
  id: Scalars['String']['input'];
};


export type MutationTemplateCloneArgs = {
  input: TemplateCloneInput;
};


export type MutationTemplateDeleteArgs = {
  id: Scalars['String']['input'];
  input: TemplateDeleteInput;
};


export type MutationTemplateDeployArgs = {
  input: TemplateDeployInput;
};


export type MutationTemplateDeployV2Args = {
  input: TemplateDeployV2Input;
};


export type MutationTemplateGenerateArgs = {
  input: TemplateGenerateInput;
};


export type MutationTemplatePublishArgs = {
  id: Scalars['String']['input'];
  input: TemplatePublishInput;
};


export type MutationTemplateRevertArgs = {
  input: TemplateRevertInput;
};


export type MutationTemplateServiceSourceEjectArgs = {
  input: TemplateServiceSourceEjectInput;
};


export type MutationTemplateUnpublishArgs = {
  id: Scalars['String']['input'];
};


export type MutationTemplateVolumeUpdateArgs = {
  serviceId: Scalars['String']['input'];
  sizeMB?: InputMaybe<Scalars['Int']['input']>;
  templateId: Scalars['String']['input'];
  volumeId: Scalars['String']['input'];
};


export type MutationTrustedDomainCreateArgs = {
  input: WorkspaceTrustedDomainCreateInput;
};


export type MutationTrustedDomainDeleteArgs = {
  id: Scalars['String']['input'];
};


export type MutationTrustedDomainRetriggerVerificationArgs = {
  id: Scalars['String']['input'];
};


export type MutationTrustedDomainUpdateArgs = {
  input: WorkspaceTrustedDomainUpdateInput;
};


export type MutationTwoFactorInfoCreateArgs = {
  input: TwoFactorInfoCreateInput;
};


export type MutationTwoFactorInfoValidateArgs = {
  input: TwoFactorInfoValidateInput;
};


export type MutationUpdateServiceEdgeConfigArgs = {
  input: UpdateServiceEdgeConfigInput;
};


export type MutationUpdateServiceEdgeRulesArgs = {
  input: UpdateServiceEdgeRulesInput;
};


export type MutationUpsertSlackChannelArgs = {
  workspaceId: Scalars['String']['input'];
};


export type MutationUsageLimitRemoveArgs = {
  input: UsageLimitRemoveInput;
};


export type MutationUsageLimitSetArgs = {
  input: UsageLimitSetInput;
};


export type MutationUserFlagsRemoveArgs = {
  input: UserFlagsRemoveInput;
};


export type MutationUserFlagsSetArgs = {
  input: UserFlagsSetInput;
};


export type MutationUserProfileUpdateArgs = {
  input: UserProfileUpdateInput;
};


export type MutationVariableCollectionUpsertArgs = {
  input: VariableCollectionUpsertInput;
};


export type MutationVariableDeleteArgs = {
  input: VariableDeleteInput;
};


export type MutationVariableUpsertArgs = {
  input: VariableUpsertInput;
};


export type MutationVolumeCreateArgs = {
  input: VolumeCreateInput;
};


export type MutationVolumeDeleteArgs = {
  volumeId: Scalars['String']['input'];
};


export type MutationVolumeInstanceBackupCreateArgs = {
  name?: InputMaybe<Scalars['String']['input']>;
  volumeInstanceId: Scalars['String']['input'];
};


export type MutationVolumeInstanceBackupDeleteArgs = {
  volumeInstanceBackupId: Scalars['String']['input'];
  volumeInstanceId: Scalars['String']['input'];
};


export type MutationVolumeInstanceBackupLockArgs = {
  volumeInstanceBackupId: Scalars['String']['input'];
  volumeInstanceId: Scalars['String']['input'];
};


export type MutationVolumeInstanceBackupRestoreArgs = {
  destination?: InputMaybe<VolumeInstanceBackupRestoreDestination>;
  replicaServiceIds?: InputMaybe<Array<Scalars['String']['input']>>;
  volumeInstanceBackupId: Scalars['String']['input'];
  volumeInstanceId: Scalars['String']['input'];
  wipeServiceIds?: InputMaybe<Array<Scalars['String']['input']>>;
};


export type MutationVolumeInstanceBackupScheduleUpdateArgs = {
  kinds: Array<VolumeInstanceBackupScheduleKind>;
  volumeInstanceId: Scalars['String']['input'];
};


export type MutationVolumeInstancePitrRestoreArgs = {
  newServiceName?: InputMaybe<Scalars['String']['input']>;
  sourceRepoPath?: InputMaybe<Scalars['String']['input']>;
  targetTimestamp: Scalars['DateTime']['input'];
  volumeInstanceId: Scalars['String']['input'];
};


export type MutationVolumeInstanceUpdateArgs = {
  environmentId?: InputMaybe<Scalars['String']['input']>;
  input: VolumeInstanceUpdateInput;
  volumeId: Scalars['String']['input'];
};


export type MutationVolumeUpdateArgs = {
  input: VolumeUpdateInput;
  volumeId: Scalars['String']['input'];
};


export type MutationWebhookTestArgs = {
  headers?: InputMaybe<Array<WebhookHeaderInput>>;
  notificationRuleId?: InputMaybe<Scalars['String']['input']>;
  payload: Scalars['String']['input'];
  url: Scalars['String']['input'];
};


export type MutationWorkspaceApiTokenDeleteArgs = {
  id: Scalars['String']['input'];
  workspaceId: Scalars['String']['input'];
};


export type MutationWorkspaceDeleteArgs = {
  id: Scalars['String']['input'];
};


export type MutationWorkspaceInviteCodeCreateArgs = {
  input: WorkspaceInviteCodeCreateInput;
  workspaceId: Scalars['String']['input'];
};


export type MutationWorkspaceInviteCodeUseArgs = {
  code: Scalars['String']['input'];
};


export type MutationWorkspaceLeaveArgs = {
  id: Scalars['String']['input'];
};


export type MutationWorkspacePermissionChangeArgs = {
  input: WorkspacePermissionChangeInput;
};


export type MutationWorkspacePolicyDeploySourceAllowlistAddArgs = {
  sourceId: Scalars['String']['input'];
  sourceType: WorkspacePolicyDeploySourceType;
  workspaceId: Scalars['String']['input'];
};


export type MutationWorkspacePolicyDeploySourceAllowlistRemoveArgs = {
  id: Scalars['String']['input'];
};


export type MutationWorkspacePolicyItemUpdateArgs = {
  enabled?: InputMaybe<Scalars['Boolean']['input']>;
  input?: InputMaybe<WorkspacePolicyItemUpdateInput>;
  policy?: InputMaybe<WorkspacePolicyName>;
  workspaceId: Scalars['String']['input'];
};


export type MutationWorkspaceSetRestrictProjectVisibilityToGroupsArgs = {
  enabled: Scalars['Boolean']['input'];
  workspaceId: Scalars['String']['input'];
};


export type MutationWorkspaceTwoFactorEnforcementUpdateArgs = {
  enabled: Scalars['Boolean']['input'];
  workspaceId: Scalars['String']['input'];
};


export type MutationWorkspaceUpdateArgs = {
  id: Scalars['String']['input'];
  input: WorkspaceUpdateInput;
};


export type MutationWorkspaceUpsertSlackChannelArgs = {
  id: Scalars['String']['input'];
};


export type MutationWorkspaceUserInviteArgs = {
  input: WorkspaceUserInviteInput;
  workspaceId: Scalars['String']['input'];
};


export type MutationWorkspaceUserRemoveArgs = {
  input: WorkspaceUserRemoveInput;
  workspaceId: Scalars['String']['input'];
};


export type MutationXAgentProjectClaimArgs = {
  buildId: Scalars['String']['input'];
  workspaceId: Scalars['String']['input'];
};

export type MysqlPitrRestorableWindow = {
  __typename?: 'MysqlPitrRestorableWindow';
  archiveConfigured: Scalars['Boolean']['output'];
  ceilingAt?: Maybe<Scalars['String']['output']>;
  fetchedAt: Scalars['String']['output'];
  floorAt?: Maybe<Scalars['String']['output']>;
  fullBackupCount: Scalars['Int']['output'];
  fullBackupsTakenAt: Array<Scalars['String']['output']>;
  lineageCount: Scalars['Int']['output'];
  listingTruncated: Scalars['Boolean']['output'];
};

/** The direction of a network flow relative to the service */
export type NetworkFlowDirection =
  | 'egress'
  | 'ingress';

/** The layer 4 protocol of a network flow */
export type NetworkFlowL4Protocol =
  | 'icmp'
  | 'icmpv6'
  | 'tcp'
  | 'udp'
  | 'unknown';

/** A single network flow log entry */
export type NetworkFlowLog = {
  __typename?: 'NetworkFlowLog';
  /** Number of bytes transferred */
  byteCount: Scalars['Int']['output'];
  /** When the flow capture ended (ISO timestamp) */
  captureEnd: Scalars['String']['output'];
  /** When the flow capture started (ISO timestamp) */
  captureStart: Scalars['String']['output'];
  /** The deployment ID */
  deploymentId: Scalars['String']['output'];
  /** The deployment instance ID */
  deploymentInstanceId: Scalars['String']['output'];
  /** Traffic direction (ingress or egress) */
  direction: NetworkFlowDirection;
  /** If packets were dropped, the reason */
  dropCause?: Maybe<Scalars['String']['output']>;
  /** Destination IP address */
  dstAddr: Scalars['String']['output'];
  /** Destination port number */
  dstPort: Scalars['Int']['output'];
  /** Unique identifier for the flow */
  flowId: Scalars['String']['output'];
  /** Whether the flow is partial or complete */
  flowState: NetworkFlowState;
  /** Layer 4 latency in milliseconds */
  l4LatencyMs: Scalars['Float']['output'];
  /** Layer 4 protocol (TCP, UDP, ICMP, etc) */
  l4Protocol: NetworkFlowL4Protocol;
  /** Number of packets transferred */
  packetCount: Scalars['Int']['output'];
  /** Type of peer (service, internet, DNS, etc) */
  peerKind: NetworkFlowPeerKind;
  /** Service instance ID of the peer (for service-to-service flows) */
  peerServiceId?: Maybe<Scalars['String']['output']>;
  /** The service ID this flow belongs to */
  serviceId: Scalars['String']['output'];
  /** Source IP address */
  srcAddr: Scalars['String']['output'];
  /** Source port number */
  srcPort: Scalars['Int']['output'];
};

/** The type of peer in a network flow */
export type NetworkFlowPeerKind =
  | 'edge_proxy'
  | 'internet'
  | 'local_dns'
  | 'service'
  | 'unknown';

/** The state of a network flow */
export type NetworkFlowState =
  | 'complete'
  | 'partial';

export type Node = {
  id: Scalars['ID']['output'];
};

export type NotificationChannel = Node & {
  __typename?: 'NotificationChannel';
  /** Webhook header values are write-only: the read side carries header names with null values. */
  config: Scalars['NotificationChannelConfig']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  updatedAt: Scalars['DateTime']['output'];
  workspaceId: Scalars['String']['output'];
};

export type NotificationDelivery = Node & {
  __typename?: 'NotificationDelivery';
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  notificationInstance: NotificationInstance;
  readAt?: Maybe<Scalars['DateTime']['output']>;
  status: NotificationDeliveryStatus;
  type: NotificationDeliveryType;
  updatedAt: Scalars['DateTime']['output'];
  userId?: Maybe<Scalars['String']['output']>;
};

export type NotificationDeliveryCreated = {
  __typename?: 'NotificationDeliveryCreated';
  delivery: NotificationDelivery;
  type: Scalars['String']['output'];
};

export type NotificationDeliveryFilterInput = {
  environmentId?: InputMaybe<Scalars['String']['input']>;
  onlyUnread?: InputMaybe<Scalars['Boolean']['input']>;
  projectId?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<NotificationStatus>;
  type?: InputMaybe<NotificationDeliveryType>;
  workspaceId?: InputMaybe<Scalars['String']['input']>;
};

export type NotificationDeliveryResolved = {
  __typename?: 'NotificationDeliveryResolved';
  deliveryIds: Array<Scalars['String']['output']>;
  type: Scalars['String']['output'];
};

export type NotificationDeliveryStatus =
  | 'FAILED'
  | 'PENDING'
  | 'SENT';

export type NotificationDeliveryType =
  | 'EMAIL'
  | 'INAPP'
  | 'WEBHOOK';

export type NotificationDeliveryUpdate = NotificationDeliveryCreated | NotificationDeliveryResolved;

export type NotificationInstance = Node & {
  __typename?: 'NotificationInstance';
  createdAt: Scalars['DateTime']['output'];
  environmentId?: Maybe<Scalars['String']['output']>;
  event: Event;
  eventId: Scalars['String']['output'];
  eventType?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  payload: Scalars['NotificationPayload']['output'];
  projectId?: Maybe<Scalars['String']['output']>;
  resolvedAt?: Maybe<Scalars['DateTime']['output']>;
  resourceId?: Maybe<Scalars['String']['output']>;
  resourceType?: Maybe<Scalars['String']['output']>;
  serviceId?: Maybe<Scalars['String']['output']>;
  severity: NotificationSeverity;
  status: NotificationStatus;
  updatedAt: Scalars['DateTime']['output'];
  volumeId?: Maybe<Scalars['String']['output']>;
  workspaceId: Scalars['String']['output'];
};

export type NotificationRule = Node & {
  __typename?: 'NotificationRule';
  channels: Array<NotificationChannel>;
  createdAt: Scalars['DateTime']['output'];
  environmentId?: Maybe<Scalars['String']['output']>;
  ephemeralEnvironments?: Maybe<Scalars['Boolean']['output']>;
  eventTypes: Array<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  projectId?: Maybe<Scalars['String']['output']>;
  serviceId?: Maybe<Scalars['String']['output']>;
  severities: Array<NotificationSeverity>;
  updatedAt: Scalars['DateTime']['output'];
  workspaceId: Scalars['String']['output'];
};

export type NotificationSeverity =
  | 'CRITICAL'
  | 'INFO'
  | 'NOTICE'
  | 'WARNING';

export type NotificationStatus =
  | 'ACTIVE'
  | 'RESOLVED';

export type ObservabilityDashboard = Node & {
  __typename?: 'ObservabilityDashboard';
  id: Scalars['ID']['output'];
  items: Array<ObservabilityDashboardItemInstance>;
  /** Changes with every write to the dashboard. Pass it to observabilityDashboardUpdate, which refuses a save based on an older one. */
  revision: Scalars['String']['output'];
};

export type ObservabilityDashboardAlert = Node & {
  __typename?: 'ObservabilityDashboardAlert';
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  resolvedAt?: Maybe<Scalars['DateTime']['output']>;
  resourceId?: Maybe<Scalars['String']['output']>;
  resourceType: MonitorAlertResourceType;
  status: MonitorStatus;
};

export type ObservabilityDashboardCreateInput = {
  environmentId: Scalars['String']['input'];
  /** If no items are provided, a default dashboard will be created. */
  items?: InputMaybe<Array<ObservabilityDashboardUpdateInput>>;
};

export type ObservabilityDashboardItem = Node & {
  __typename?: 'ObservabilityDashboardItem';
  config: ObservabilityDashboardItemConfig;
  description?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  monitors: Array<ObservabilityDashboardMonitor>;
  name: Scalars['String']['output'];
  type: ObservabilityDashboardItemType;
};

export type ObservabilityDashboardItemConfig = {
  __typename?: 'ObservabilityDashboardItemConfig';
  httpMetric?: Maybe<HttpMetricKind>;
  logsFilter?: Maybe<Scalars['String']['output']>;
  measurements?: Maybe<Array<MetricMeasurement>>;
  projectUsageProperties?: Maybe<Array<ProjectUsageProperty>>;
  query?: Maybe<Scalars['String']['output']>;
  resourceIds?: Maybe<Array<Scalars['String']['output']>>;
  /** How the panel draws its query. Absent means the default for the query's type. */
  visualization?: Maybe<Scalars['String']['output']>;
};

export type ObservabilityDashboardItemConfigInput = {
  httpMetric?: InputMaybe<HttpMetricKind>;
  logsFilter?: InputMaybe<Scalars['String']['input']>;
  measurements?: InputMaybe<Array<MetricMeasurement>>;
  projectUsageProperties?: InputMaybe<Array<ProjectUsageProperty>>;
  /** The panel's RailQL query. Left out, the panel keeps its stored query and visualization. */
  query?: InputMaybe<Scalars['String']['input']>;
  resourceIds?: InputMaybe<Array<Scalars['String']['input']>>;
  /** How the panel draws its query, one the query's result allows. Absent means the default for the query's type. */
  visualization?: InputMaybe<Scalars['String']['input']>;
};

export type ObservabilityDashboardItemCreateInput = {
  config: ObservabilityDashboardItemConfigInput;
  description?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['String']['input'];
  name: Scalars['String']['input'];
  type: ObservabilityDashboardItemType;
};

export type ObservabilityDashboardItemInstance = Node & {
  __typename?: 'ObservabilityDashboardItemInstance';
  dashboardItem: ObservabilityDashboardItem;
  displayConfig: Scalars['DisplayConfig']['output'];
  id: Scalars['ID']['output'];
};

export type ObservabilityDashboardItemType =
  | 'DNS_LOGS_ITEM'
  | 'HTTP_LOGS_ITEM'
  | 'HTTP_METRICS_ITEM'
  | 'NETWORK_LOGS_ITEM'
  | 'PROJECT_USAGE_ITEM'
  | 'RAILQL_ITEM'
  | 'SERVICE_LOGS_ITEM'
  | 'SERVICE_METRICS_ITEM'
  | 'VOLUME_METRICS_ITEM';

export type ObservabilityDashboardMonitor = Node & {
  __typename?: 'ObservabilityDashboardMonitor';
  alerts: Array<ObservabilityDashboardAlert>;
  config: ObservabilityDashboardMonitorConfig;
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  updatedAt: Scalars['DateTime']['output'];
};


export type ObservabilityDashboardMonitorAlertsArgs = {
  endDate?: InputMaybe<Scalars['DateTime']['input']>;
  startDate?: InputMaybe<Scalars['DateTime']['input']>;
};

export type ObservabilityDashboardMonitorConfig = MonitorThresholdConfig;

export type ObservabilityDashboardMonitorCreateInput = {
  config: MonitorConfigInput;
};

export type ObservabilityDashboardMonitorUpdateInput = {
  config: MonitorConfigInput;
};

export type ObservabilityDashboardUpdateInput = {
  dashboardItem: ObservabilityDashboardItemCreateInput;
  displayConfig: Scalars['DisplayConfig']['input'];
  id: Scalars['String']['input'];
};

export type OperationStatus =
  | 'applied'
  | 'applying'
  | 'failed'
  | 'staged';

export type PageInfo = {
  __typename?: 'PageInfo';
  endCursor?: Maybe<Scalars['String']['output']>;
  hasNextPage: Scalars['Boolean']['output'];
  hasPreviousPage: Scalars['Boolean']['output'];
  startCursor?: Maybe<Scalars['String']['output']>;
};

export type PartnerProfile = {
  __typename?: 'PartnerProfile';
  category: Scalars['String']['output'];
  description: Scalars['String']['output'];
  slug: Scalars['String']['output'];
  type: PartnerProfileType;
  website: Scalars['String']['output'];
};

export type PartnerProfileType =
  | 'BASIC_PARTNER'
  | 'LIMITED_PARTNER'
  | 'TEMPLATE_MAINTAINER';

export type Passkey = Node & {
  __typename?: 'Passkey';
  aaguid?: Maybe<Scalars['String']['output']>;
  backedUp: Scalars['Boolean']['output'];
  createdAt: Scalars['DateTime']['output'];
  credentialId: Scalars['String']['output'];
  deviceName: Scalars['String']['output'];
  deviceType: Scalars['String']['output'];
  displayName?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  lastUsedAt?: Maybe<Scalars['DateTime']['output']>;
  lastUsedDevice?: Maybe<Scalars['String']['output']>;
  transports: Array<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};

export type PaymentMethod = {
  __typename?: 'PaymentMethod';
  card?: Maybe<PaymentMethodCard>;
  id: Scalars['String']['output'];
};

export type PaymentMethodCard = {
  __typename?: 'PaymentMethodCard';
  brand: Scalars['String']['output'];
  country?: Maybe<Scalars['String']['output']>;
  last4: Scalars['String']['output'];
};

/** An email change the authenticated user requested and has not confirmed yet. */
export type PendingEmailChange = {
  __typename?: 'PendingEmailChange';
  /** The address the change is to. */
  email: Scalars['String']['output'];
  /** When the confirmation link stops working. */
  expiresAt: Scalars['DateTime']['output'];
  requestedAt: Scalars['DateTime']['output'];
};

/** Live replication health of an HA database cluster's members. Used to gate the Enable/Disable PITR buttons on the same 'caught up' definition the rollout enforces. */
export type PitrHaClusterReplicationHealth = {
  __typename?: 'PitrHaClusterReplicationHealth';
  allHealthy: Scalars['Boolean']['output'];
  checkedAt: Scalars['String']['output'];
  environmentId: Scalars['String']['output'];
  members: Array<PitrHaMemberReplicationHealth>;
  reachable: Scalars['Boolean']['output'];
  rootServiceId: Scalars['String']['output'];
};

export type PitrHaMemberReplicationHealth = {
  __typename?: 'PitrHaMemberReplicationHealth';
  healthy: Scalars['Boolean']['output'];
  isLeader: Scalars['Boolean']['output'];
  lagMb?: Maybe<Scalars['Int']['output']>;
  patroniName?: Maybe<Scalars['String']['output']>;
  serviceId: Scalars['String']['output'];
  serviceName: Scalars['String']['output'];
  state?: Maybe<Scalars['String']['output']>;
};

export type PitrHaWorkflowDirection =
  | 'DISABLE'
  | 'ENABLE';

export type PitrHaWorkflowMemberProgress = {
  __typename?: 'PitrHaWorkflowMemberProgress';
  isLeader: Scalars['Boolean']['output'];
  serviceId: Scalars['String']['output'];
  serviceName: Scalars['String']['output'];
  status: PitrHaWorkflowMemberStatus;
};

export type PitrHaWorkflowMemberStatus =
  | 'HEALTHY'
  | 'PENDING'
  | 'RESTARTING'
  | 'SKIPPED';

export type PitrHaWorkflowPhase =
  | 'CREATING_BUCKET'
  | 'DONE'
  | 'FAILED'
  | 'PATCHING_DCS'
  | 'PLANNING'
  | 'REMOVING_VARIABLES'
  | 'ROLLING_EX_LEADER'
  | 'ROLLING_REPLICAS'
  | 'SWITCHING_OVER'
  | 'VERIFYING'
  | 'WRITING_VARIABLES';

/** Progress of an in-flight or recently completed PITR enable/disable rollout on an HA database cluster. */
export type PitrHaWorkflowProgress = {
  __typename?: 'PitrHaWorkflowProgress';
  clusterMutated: Scalars['Boolean']['output'];
  completedAt?: Maybe<Scalars['String']['output']>;
  currentMemberServiceId?: Maybe<Scalars['String']['output']>;
  direction: PitrHaWorkflowDirection;
  engine?: Maybe<Scalars['String']['output']>;
  environmentId: Scalars['String']['output'];
  errorMessage?: Maybe<Scalars['String']['output']>;
  failedAtPhase?: Maybe<PitrHaWorkflowPhase>;
  members: Array<PitrHaWorkflowMemberProgress>;
  newLeaderServiceId?: Maybe<Scalars['String']['output']>;
  phase: PitrHaWorkflowPhase;
  projectId: Scalars['String']['output'];
  rootServiceId: Scalars['String']['output'];
  startedAt: Scalars['String']['output'];
  updatedAt: Scalars['String']['output'];
  workflowId: Scalars['String']['output'];
};

/** Estimated disk space a point-in-time restore to a target needs, and whether it fits your plan's largest volume. A conservative estimate for the restore dialog's warning. */
export type PitrRestoreScratchEstimate = {
  __typename?: 'PitrRestoreScratchEstimate';
  baseBackupLabel: Scalars['String']['output'];
  dataMB: Scalars['Int']['output'];
  estimatedScratchMB: Scalars['Int']['output'];
  likelyToFit: Scalars['Boolean']['output'];
  planMaxSizeMB: Scalars['Int']['output'];
  walMB: Scalars['Int']['output'];
};

export type Plan =
  | 'FREE'
  | 'HOBBY'
  | 'PRO';

export type PlanLimitOverride = Node & {
  __typename?: 'PlanLimitOverride';
  config: Scalars['SubscriptionPlanLimit']['output'];
  id: Scalars['ID']['output'];
};

export type PlatformFeatureFlag =
  | 'ACTIVITY_FEED_FILTERS_KILLSWITCH'
  | 'AGENT_BOOTSTRAPS_KILLSWITCH'
  | 'AGENT_BYOK_KILLSWITCH'
  | 'AGENT_CACHE_TOKEN_BILLING'
  | 'AGENT_DASHBOARD_NEW_ACCOUNTS'
  | 'AGENT_USAGE_CH_INGEST'
  | 'AI_GATEWAY_AGENTS'
  | 'ALERT_SUS_USERS_CRON_KILLSWITCH'
  | 'AUTOMATION_PR_TRIGGER_WEBHOOK'
  | 'BUILD_DEPLOY_QUEUE_V2'
  | 'CAC_T0_KILLSWITCH'
  | 'CANVAS_CROSS_ENV_GUARD_ENFORCE'
  | 'CLICKHOUSE_WORKSPACE_LIMIT_ENFORCE'
  | 'CS_MCP'
  | 'CS_MCP_EXPRESS'
  | 'CTRD_IMAGE_STORE_ROLLOUT'
  | 'DEFAULT_USAGE_ALERTS'
  | 'DEK_REGISTRY_CACHE'
  | 'DEK_REGISTRY_RECORD_ON_MISS'
  | 'DEMO_PERCENTAGE_ROLLOUT'
  | 'DEPLOYMENT_ARCHIVE_PRODUCE'
  | 'DEPLOYMENT_DIAGNOSIS_KILLSWITCH'
  | 'DEPLOYMENT_RETENTION_ARCHIVE'
  | 'DEPLOYMENT_RETENTION_SEED'
  | 'DEPLOY_SUPERSEDE_ON_PUSH'
  | 'DEV_STUDIO'
  | 'DEV_STUDIO_ANON_PROVISIONS'
  | 'DOMAIN_RECONCILE_KILLSWITCH'
  | 'EMAIL_FORWARDING_KILLSWITCH'
  | 'EMAIL_LOGIN_UNANSWERED_PAUSE'
  | 'ENVIRONMENT_PATCH_ARCHIVE_PRODUCE'
  | 'ENVIRONMENT_PATCH_ARCHIVE_READ'
  | 'ENVIRONMENT_PATCH_ARCHIVE_READ_SIMULATE'
  | 'ENVIRONMENT_PATCH_PRUNE'
  | 'GEMINI_DECISIONS_ROLLOUT'
  | 'INBOUND_HOOKS_RECEIVER'
  | 'KAFKA_EPHEMERAL_ENVIRONMENT_UPDATES'
  | 'LIVENESS_DEFAULT_ON'
  | 'LOGS_LONG_WINDOW_CHUNKING'
  | 'MANAGED_VOLUME_MIGRATION_KILLSWITCH'
  | 'MCP_OAUTH_AUDIENCE_ENFORCE'
  | 'MCP_OAUTH_CIMD'
  | 'MCP_OAUTH_SCOPE_CHALLENGES'
  | 'MCP_OAUTH_TOKEN_ROUTE_FENCE'
  | 'NEW_PROJECT_PAGE'
  | 'NEW_STRIPE_WEBHOOK_VERSION_ROLLOUT'
  | 'NUDGES'
  | 'NUDGE_BACKUP_SCHEDULE_MISSING'
  | 'NUDGE_CONNECTOR_NEEDS_ATTENTION'
  | 'NUDGE_FIRST_DEPLOY_FAILED'
  | 'NUDGE_PUBLIC_DB_URL_WITHIN_PROJECT'
  | 'NUDGE_RESUBSCRIBE_AFTER_DEAD_INVOICE'
  | 'NUDGE_UPGRADE_TO_PRO'
  | 'OAUTH_DCR_KILLSWITCH'
  | 'PRE_DEPLOY_TIMEOUT_KILLSWITCH'
  | 'PROJECT_HISTORY_DUAL_WRITE'
  | 'RADAR_DNS_ANON_ENFORCEMENT'
  | 'RADAR_HTTP_PATTERN_DETECTION'
  | 'RADAR_SIGNUP_ENFORCE'
  | 'RAILQL_GET_LOGS_NUDGE'
  | 'RAILQL_HIDE_OLD_MCP_TOOLS'
  | 'RAILQL_ROLLOUT'
  | 'RBS_FREE_PLAN_DEFAULT'
  | 'RBS_HOBBY_PLAN_DEFAULT'
  | 'RBS_PRO_PLAN_DEFAULT'
  | 'RELAY_SPEND_RESERVATION_KILLSWITCH'
  | 'RESTRICTED_SOURCE_REUSE_ENFORCE'
  | 'RESTRICTED_WORKSPACE_API_ENFORCE'
  | 'RESTRICTION_ABUSE_QUEUE'
  | 'SECRETS_SHADOW_COMPARE_SAMPLE'
  | 'SECRET_SCANNING_EMAIL'
  | 'SECRET_SCANNING_REVOKE'
  | 'SERVICEINSTANCE_DATALOADER_FOR_STATIC_URL'
  | 'SPLIT_USAGE_QUERIES'
  | 'SSH_ANON_PROVISIONING'
  | 'SSH_ANON_REFUSE_NO_PTY'
  | 'SSH_ANON_REFUSE_ZERO_SIZE_PTY'
  | 'SSH_TRIAL_GUEST_IDLE_SLEEP'
  | 'STRIPE_INTERACTIVE_SUBSCRIPTION_ON_SESSION'
  | 'STRIPE_METERS_NEW_ACCOUNTS'
  | 'STRIPE_METERS_SHADOW_ENABLED'
  | 'STRIPE_WEBHOOK_DISPUTE_CANCELLATION'
  | 'TRIAL_RELAY_MODEL_ALLOWLIST_KILLSWITCH'
  | 'UPDATED_VM_QUERIES'
  | 'USAGE_SETTLED_DAY_CACHE'
  | 'VERIFIERS'
  | 'VM_COUPON_MIGRATION'
  | 'VM_ROLLOUT_EVACUATE'
  | 'VM_ROLLOUT_PAUSE'
  | 'VM_USAGE_CH_INGEST'
  | 'WORKSPACE_MCP_KILLSWITCH'
  | 'X_AGENT_BUILDS';

export type PlatformFeatureFlagStatus = {
  __typename?: 'PlatformFeatureFlagStatus';
  flag: PlatformFeatureFlag;
  rolloutPercentage: Scalars['Int']['output'];
  status: Scalars['Boolean']['output'];
  type: PlatformFeatureFlagType;
};

export type PlatformFeatureFlagType =
  | 'BOOLEAN'
  | 'PERCENTAGE';

export type PlatformStatus = {
  __typename?: 'PlatformStatus';
  incident?: Maybe<Incident>;
  isStable: Scalars['Boolean']['output'];
  maintenance?: Maybe<Maintenance>;
};

export type Plugin = Node & {
  __typename?: 'Plugin';
  containers: PluginContainersConnection;
  createdAt: Scalars['DateTime']['output'];
  deletedAt?: Maybe<Scalars['DateTime']['output']>;
  deprecatedAt?: Maybe<Scalars['DateTime']['output']>;
  friendlyName: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  logsEnabled: Scalars['Boolean']['output'];
  migrationDatabaseServiceId?: Maybe<Scalars['String']['output']>;
  name: PluginType;
  project: Project;
  status: PluginStatus;
  variables: PluginVariablesConnection;
};


export type PluginContainersArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type PluginVariablesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};

export type PluginContainersConnection = {
  __typename?: 'PluginContainersConnection';
  edges: Array<PluginContainersConnectionEdge>;
  pageInfo: PageInfo;
};

export type PluginContainersConnectionEdge = {
  __typename?: 'PluginContainersConnectionEdge';
  cursor: Scalars['String']['output'];
  node: Container;
};

export type PluginStatus =
  | 'DEPRECATED'
  | 'LOCKED'
  | 'REMOVED'
  | 'RUNNING'
  | 'STOPPED';

export type PluginType =
  | 'mongodb'
  | 'mysql'
  | 'postgresql'
  | 'redis';

export type PluginVariablesConnection = {
  __typename?: 'PluginVariablesConnection';
  edges: Array<PluginVariablesConnectionEdge>;
  pageInfo: PageInfo;
};

export type PluginVariablesConnectionEdge = {
  __typename?: 'PluginVariablesConnectionEdge';
  cursor: Scalars['String']['output'];
  node: Variable;
};

export type PostgresHaUptimeCluster = {
  __typename?: 'PostgresHaUptimeCluster';
  availability?: Maybe<Scalars['Float']['output']>;
  degradedMinutes: Scalars['Int']['output'];
  downMinutes: Scalars['Int']['output'];
  environmentId: Scalars['String']['output'];
  environmentName?: Maybe<Scalars['String']['output']>;
  excludedMinutes: Scalars['Int']['output'];
  /** The last local probe round's redundancy reading, as JSON: the verdict, its class, the reading's counts (expected/healthy replicas, etcd, HAProxy) and every member's probe outcome and role. Null until a round has run for the cluster. */
  lastRedundancyRound?: Maybe<Scalars['String']['output']>;
  measuredMinutes: Scalars['Int']['output'];
  openWindow?: Maybe<PostgresHaUptimeOpenWindow>;
  platformDownMinutes: Scalars['Int']['output'];
  projectId: Scalars['String']['output'];
  projectName?: Maybe<Scalars['String']['output']>;
  recent: Scalars['String']['output'];
  redundancy?: Maybe<Scalars['Float']['output']>;
  redundancyMeasuredMinutes: Scalars['Int']['output'];
  region?: Maybe<Scalars['String']['output']>;
  /** The cluster's root Postgres service. */
  rootServiceId: Scalars['String']['output'];
  rootServiceName?: Maybe<Scalars['String']['output']>;
  unknownMinutes: Scalars['Int']['output'];
  upMinutes: Scalars['Int']['output'];
  windows: Scalars['Int']['output'];
  workspaceName?: Maybe<Scalars['String']['output']>;
};

export type PostgresHaUptimeClusterReport = {
  __typename?: 'PostgresHaUptimeClusterReport';
  cluster?: Maybe<PostgresHaUptimeCluster>;
  daily: Array<PostgresHaUptimeDay>;
  windows: Array<PostgresHaUptimeWindow>;
};

export type PostgresHaUptimeDay = {
  __typename?: 'PostgresHaUptimeDay';
  day: Scalars['String']['output'];
  degradedMinutes: Scalars['Int']['output'];
  downMinutes: Scalars['Int']['output'];
  excludedMinutes: Scalars['Int']['output'];
  measuredMinutes: Scalars['Int']['output'];
  redundancyMeasuredMinutes: Scalars['Int']['output'];
  unknownMinutes: Scalars['Int']['output'];
  upMinutes: Scalars['Int']['output'];
};

export type PostgresHaUptimeOpenWindow = {
  __typename?: 'PostgresHaUptimeOpenWindow';
  customerInitiated: Scalars['Boolean']['output'];
  failureClass?: Maybe<Scalars['String']['output']>;
  id: Scalars['String']['output'];
  startedAt: Scalars['String']['output'];
};

export type PostgresHaUptimeWindow = {
  __typename?: 'PostgresHaUptimeWindow';
  customerInitiated: Scalars['Boolean']['output'];
  endedAt?: Maybe<Scalars['String']['output']>;
  environmentId: Scalars['String']['output'];
  environmentName?: Maybe<Scalars['String']['output']>;
  evidence?: Maybe<Scalars['String']['output']>;
  failureClass?: Maybe<Scalars['String']['output']>;
  id: Scalars['String']['output'];
  minutes: Scalars['Int']['output'];
  projectId: Scalars['String']['output'];
  projectName?: Maybe<Scalars['String']['output']>;
  redundancyClass?: Maybe<Scalars['String']['output']>;
  /** The cluster's root Postgres service. */
  rootServiceId: Scalars['String']['output'];
  sli: Scalars['String']['output'];
  startedAt: Scalars['String']['output'];
};

export type Preferences = Node & {
  __typename?: 'Preferences';
  buildFailedEmail: Scalars['Boolean']['output'];
  changelogEmail: Scalars['Boolean']['output'];
  communityEmail: Scalars['Boolean']['output'];
  deployCrashedEmail: Scalars['Boolean']['output'];
  ephemeralEnvironmentEmail: Scalars['Boolean']['output'];
  id: Scalars['ID']['output'];
  marketingEmail: Scalars['Boolean']['output'];
  subprocessorUpdatesEmail: Scalars['Boolean']['output'];
  templateQueueEmail: Scalars['Boolean']['output'];
  usageEmail: Scalars['Boolean']['output'];
};

export type PreferencesUpdateData = {
  buildFailedEmail?: InputMaybe<Scalars['Boolean']['input']>;
  changelogEmail?: InputMaybe<Scalars['Boolean']['input']>;
  communityEmail?: InputMaybe<Scalars['Boolean']['input']>;
  deployCrashedEmail?: InputMaybe<Scalars['Boolean']['input']>;
  ephemeralEnvironmentEmail?: InputMaybe<Scalars['Boolean']['input']>;
  marketingEmail?: InputMaybe<Scalars['Boolean']['input']>;
  subprocessorUpdatesEmail?: InputMaybe<Scalars['Boolean']['input']>;
  templateQueueEmail?: InputMaybe<Scalars['Boolean']['input']>;
  token?: InputMaybe<Scalars['String']['input']>;
  usageEmail?: InputMaybe<Scalars['Boolean']['input']>;
};

export type PrivateNetwork = {
  __typename?: 'PrivateNetwork';
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  deletedAt?: Maybe<Scalars['DateTime']['output']>;
  dnsName: Scalars['String']['output'];
  environmentId: Scalars['String']['output'];
  name: Scalars['String']['output'];
  networkId: Scalars['BigInt']['output'];
  projectId: Scalars['String']['output'];
  publicId: Scalars['String']['output'];
  tags: Array<Scalars['String']['output']>;
};

export type PrivateNetworkEndpoint = {
  __typename?: 'PrivateNetworkEndpoint';
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  deletedAt?: Maybe<Scalars['DateTime']['output']>;
  dnsName: Scalars['String']['output'];
  newDnsName?: Maybe<Scalars['String']['output']>;
  privateIps: Array<Scalars['String']['output']>;
  publicId: Scalars['String']['output'];
  serviceInstanceId: Scalars['String']['output'];
  syncStatus: PrivateNetworkEndpointSyncStatus;
  tags: Array<Scalars['String']['output']>;
};

export type PrivateNetworkEndpointSyncStatus =
  | 'ACTIVE'
  | 'CREATING'
  | 'DELETED'
  | 'DELETING'
  | 'UNSPECIFIED'
  | 'UPDATING';

export type Project = Node & {
  __typename?: 'Project';
  baseEnvironment?: Maybe<Environment>;
  baseEnvironmentId?: Maybe<Scalars['String']['output']>;
  botPrEnvironments: Scalars['Boolean']['output'];
  buckets: ProjectBucketsConnection;
  /** Whether environments created from now on start with Railway Authentication protecting services that have no setting of their own. Existing environments keep their own default. */
  clearanceDefaultForNewEnvironments: Scalars['Boolean']['output'];
  /** The project's Railway Authentication tokens that still work (not revoked, not expired), newest first. */
  clearanceTokens: Array<ClearanceToken>;
  createdAt: Scalars['DateTime']['output'];
  deletedAt?: Maybe<Scalars['DateTime']['output']>;
  /** @deprecated Use environment.deploymentTriggers for properly scoped access control */
  deploymentTriggers: ProjectDeploymentTriggersConnection;
  /** @deprecated Use environment.deployments for properly scoped access control */
  deployments: ProjectDeploymentsConnection;
  description?: Maybe<Scalars['String']['output']>;
  environments: ProjectEnvironmentsConnection;
  expiredAt?: Maybe<Scalars['DateTime']['output']>;
  featureFlags: Array<ActiveProjectFeatureFlag>;
  focusedPrEnvironments: Scalars['Boolean']['output'];
  groups: ProjectGroupsConnection;
  id: Scalars['ID']['output'];
  isPublic: Scalars['Boolean']['output'];
  isScratchpad: Scalars['Boolean']['output'];
  isTempProject: Scalars['Boolean']['output'];
  members: Array<ProjectMember>;
  name: Scalars['String']['output'];
  /** @deprecated Plugins have been removed */
  plugins: ProjectPluginsConnection;
  prDeploys: Scalars['Boolean']['output'];
  /** The id of the oldest non-ephemeral environment for this project (typically production). Used by the dashboard to render project cards without fetching the full environments connection. */
  primaryEnvironmentId?: Maybe<Scalars['String']['output']>;
  projectPermissions: ProjectProjectPermissionsConnection;
  services: ProjectServicesConnection;
  subscriptionPlanLimit: Scalars['SubscriptionPlanLimit']['output'];
  subscriptionType: SubscriptionPlanType;
  /** @deprecated Use workspace */
  team?: Maybe<Team>;
  /** @deprecated Use workspaceId */
  teamId?: Maybe<Scalars['String']['output']>;
  /** @deprecated Tracing is set per service instance: read ServiceInstance.tracingEnabled. True when any instance in the project is traced. */
  tracingEnabled: Scalars['Boolean']['output'];
  /** @deprecated The edge traces every client-facing request; there is no sample rate. Always null. */
  tracingSampleRate?: Maybe<Scalars['Float']['output']>;
  updatedAt: Scalars['DateTime']['output'];
  /** Highest project-scoped role the current user holds on this project, through a direct project permission or an access group. Does not include the workspace role. */
  viewerRole?: Maybe<ProjectRole>;
  volumes: ProjectVolumesConnection;
  workspace?: Maybe<Workspace>;
  workspaceId?: Maybe<Scalars['String']['output']>;
};


export type ProjectBucketsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type ProjectDeploymentTriggersArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type ProjectDeploymentsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type ProjectEnvironmentsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  isEphemeral?: InputMaybe<Scalars['Boolean']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<SortOrder>;
};


export type ProjectGroupsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type ProjectPluginsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type ProjectProjectPermissionsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type ProjectServicesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type ProjectVolumesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};

export type ProjectBucketsConnection = {
  __typename?: 'ProjectBucketsConnection';
  edges: Array<ProjectBucketsConnectionEdge>;
  pageInfo: PageInfo;
};

export type ProjectBucketsConnectionEdge = {
  __typename?: 'ProjectBucketsConnectionEdge';
  cursor: Scalars['String']['output'];
  node: Bucket;
};

export type ProjectClearanceDefaultUpdateInput = {
  enabled: Scalars['Boolean']['input'];
  projectId: Scalars['String']['input'];
};

export type ProjectComplianceInfo = {
  __typename?: 'ProjectComplianceInfo';
  /** Permissions for each project member */
  memberPermissions: Array<ProjectMemberPermissionsInfo>;
  projectId: Scalars['String']['output'];
  projectName: Scalars['String']['output'];
  /** Backup schedules for database services */
  serviceBackups: Array<ServiceBackupInfo>;
  /** 2FA status for each project member */
  twoFactorMembers: Array<ProjectMemberTwoFactorInfo>;
  workspaceId: Scalars['String']['output'];
};

export type ProjectCreateInput = {
  defaultEnvironmentName?: InputMaybe<Scalars['String']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  isMonorepo?: InputMaybe<Scalars['Boolean']['input']>;
  isPublic?: InputMaybe<Scalars['Boolean']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  prDeploys?: InputMaybe<Scalars['Boolean']['input']>;
  repo?: InputMaybe<ProjectCreateRepo>;
  runtime?: InputMaybe<PublicRuntime>;
  workspaceId?: InputMaybe<Scalars['String']['input']>;
};

export type ProjectCreateRepo = {
  branch: Scalars['String']['input'];
  fullRepoName: Scalars['String']['input'];
  /** Creates the repo's service as a Website when WEBSITE. Null for ordinary services. */
  kind?: InputMaybe<ServiceKind>;
};

export type ProjectDeploymentTriggersConnection = {
  __typename?: 'ProjectDeploymentTriggersConnection';
  edges: Array<ProjectDeploymentTriggersConnectionEdge>;
  pageInfo: PageInfo;
};

export type ProjectDeploymentTriggersConnectionEdge = {
  __typename?: 'ProjectDeploymentTriggersConnectionEdge';
  cursor: Scalars['String']['output'];
  node: DeploymentTrigger;
};

export type ProjectDeploymentsConnection = {
  __typename?: 'ProjectDeploymentsConnection';
  edges: Array<ProjectDeploymentsConnectionEdge>;
  pageInfo: PageInfo;
};

export type ProjectDeploymentsConnectionEdge = {
  __typename?: 'ProjectDeploymentsConnectionEdge';
  cursor: Scalars['String']['output'];
  node: Deployment;
};

export type ProjectEnvironmentsConnection = {
  __typename?: 'ProjectEnvironmentsConnection';
  edges: Array<ProjectEnvironmentsConnectionEdge>;
  pageInfo: PageInfo;
};

export type ProjectEnvironmentsConnectionEdge = {
  __typename?: 'ProjectEnvironmentsConnectionEdge';
  cursor: Scalars['String']['output'];
  node: Environment;
};

export type ProjectFeatureFlagToggleInput = {
  flag: ActiveProjectFeatureFlag;
  projectId: Scalars['String']['input'];
};

export type ProjectGroupsConnection = {
  __typename?: 'ProjectGroupsConnection';
  edges: Array<ProjectGroupsConnectionEdge>;
  pageInfo: PageInfo;
};

export type ProjectGroupsConnectionEdge = {
  __typename?: 'ProjectGroupsConnectionEdge';
  cursor: Scalars['String']['output'];
  node: Group;
};

export type ProjectHistoryConnection = {
  __typename?: 'ProjectHistoryConnection';
  edges: Array<ProjectHistoryEntryEdge>;
  pageInfo: ProjectHistoryPageInfo;
};

/** One settled change in an environment: a system event or a terminal operation (patch, deploy, …). */
export type ProjectHistoryEntry = {
  __typename?: 'ProjectHistoryEntry';
  action: Scalars['String']['output'];
  /** Minimal payload for activity feed list rendering. Same trimming as Event.activityPayload. */
  activityPayload?: Maybe<Scalars['JSON']['output']>;
  actor: ProjectOperationActor;
  changes: Scalars['JSON']['output'];
  /** When the change settled. */
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['String']['output'];
  object: Scalars['String']['output'];
  /** '' for a plain event; e.g. 'patch', 'deploy' for operations. */
  operationKind: Scalars['String']['output'];
  /** '' for a plain event; 'applied' or 'failed' for operations. */
  outcome: Scalars['String']['output'];
  parentRef?: Maybe<Scalars['String']['output']>;
  payload?: Maybe<Scalars['JSON']['output']>;
  serviceIds: Array<Scalars['String']['output']>;
  severity: EventSeverity;
  source: Scalars['String']['output'];
  workflowId?: Maybe<Scalars['String']['output']>;
};

export type ProjectHistoryEntryEdge = {
  __typename?: 'ProjectHistoryEntryEdge';
  cursor: Scalars['String']['output'];
  node: ProjectHistoryEntry;
};

export type ProjectHistoryPageInfo = {
  __typename?: 'ProjectHistoryPageInfo';
  endCursor?: Maybe<Scalars['String']['output']>;
  hasNextPage: Scalars['Boolean']['output'];
};

export type ProjectInvitation = {
  __typename?: 'ProjectInvitation';
  email: Scalars['String']['output'];
  expiresAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  inviter?: Maybe<ProjectInvitationInviter>;
  isExpired: Scalars['Boolean']['output'];
  project: PublicProjectInformation;
};

export type ProjectInvitationInviter = {
  __typename?: 'ProjectInvitationInviter';
  email: Scalars['String']['output'];
  name?: Maybe<Scalars['String']['output']>;
};

export type ProjectInvitee = {
  email: Scalars['String']['input'];
  role: ProjectRole;
};

export type ProjectMember = {
  __typename?: 'ProjectMember';
  avatar?: Maybe<Scalars['String']['output']>;
  email: Scalars['String']['output'];
  id: Scalars['String']['output'];
  name?: Maybe<Scalars['String']['output']>;
  role: ProjectRole;
};

export type ProjectMemberAddInput = {
  projectId: Scalars['String']['input'];
  role: ProjectRole;
  userId: Scalars['String']['input'];
};

export type ProjectMemberPermissionsInfo = {
  __typename?: 'ProjectMemberPermissionsInfo';
  email: Scalars['String']['output'];
  name?: Maybe<Scalars['String']['output']>;
  role: ProjectRole;
};

export type ProjectMemberRemoveInput = {
  projectId: Scalars['String']['input'];
  userId: Scalars['String']['input'];
};

export type ProjectMemberTwoFactorInfo = {
  __typename?: 'ProjectMemberTwoFactorInfo';
  email: Scalars['String']['output'];
  /** List of enabled 2FA methods (AUTHENTICATOR, PASSKEY) */
  enabledMethods: Array<TwoFactorMethodCompliance>;
  name?: Maybe<Scalars['String']['output']>;
  twoFactorAuthEnabled: Scalars['Boolean']['output'];
};

export type ProjectMemberUpdateInput = {
  projectId: Scalars['String']['input'];
  role: ProjectRole;
  userId: Scalars['String']['input'];
};

export type ProjectOperation = {
  __typename?: 'ProjectOperation';
  actor: ProjectOperationActor;
  changes: Scalars['JSON']['output'];
  /** In-flight child operations (e.g. deployments created by this patch). */
  children: Array<ProjectOperation>;
  environmentId: Scalars['String']['output'];
  finishedAt?: Maybe<Scalars['DateTime']['output']>;
  id: Scalars['String']['output'];
  kind: Scalars['String']['output'];
  parentRef?: Maybe<Scalars['String']['output']>;
  startedAt: Scalars['DateTime']['output'];
  status: OperationStatus;
  workflowId?: Maybe<Scalars['String']['output']>;
};

export type ProjectOperationActor = {
  __typename?: 'ProjectOperationActor';
  onBehalfOf?: Maybe<Scalars['String']['output']>;
  principal?: Maybe<Scalars['String']['output']>;
  surface?: Maybe<Scalars['String']['output']>;
};

export type ProjectPermission = Node & {
  __typename?: 'ProjectPermission';
  id: Scalars['ID']['output'];
  projectId: Scalars['String']['output'];
  role: ProjectRole;
  userId: Scalars['String']['output'];
};

export type ProjectPluginsConnection = {
  __typename?: 'ProjectPluginsConnection';
  edges: Array<ProjectPluginsConnectionEdge>;
  pageInfo: PageInfo;
};

export type ProjectPluginsConnectionEdge = {
  __typename?: 'ProjectPluginsConnectionEdge';
  cursor: Scalars['String']['output'];
  node: Plugin;
};

export type ProjectProjectPermissionsConnection = {
  __typename?: 'ProjectProjectPermissionsConnection';
  edges: Array<ProjectProjectPermissionsConnectionEdge>;
  pageInfo: PageInfo;
};

export type ProjectProjectPermissionsConnectionEdge = {
  __typename?: 'ProjectProjectPermissionsConnectionEdge';
  cursor: Scalars['String']['output'];
  node: ProjectPermission;
};

export type ProjectResourceAccess = {
  __typename?: 'ProjectResourceAccess';
  customDomain: AccessRule;
  databaseDeployment: AccessRule;
  deployment: AccessRule;
  environment: AccessRule;
  /** @deprecated Plugins have been removed */
  plugin: AccessRule;
  sandbox: AccessRule;
};

export type ProjectRole =
  | 'ADMIN'
  | 'MEMBER'
  | 'VIEWER';

export type ProjectServiceUsagePage = {
  __typename?: 'ProjectServiceUsagePage';
  pageInfo: ProjectServiceUsagePageInfo;
  usage: Array<AggregatedUsage>;
};

export type ProjectServiceUsagePageInfo = {
  __typename?: 'ProjectServiceUsagePageInfo';
  endCursor?: Maybe<Scalars['String']['output']>;
  hasNextPage: Scalars['Boolean']['output'];
};

export type ProjectServicesConnection = {
  __typename?: 'ProjectServicesConnection';
  edges: Array<ProjectServicesConnectionEdge>;
  pageInfo: PageInfo;
};

export type ProjectServicesConnectionEdge = {
  __typename?: 'ProjectServicesConnectionEdge';
  cursor: Scalars['String']['output'];
  node: Service;
};

export type ProjectToken = Node & {
  __typename?: 'ProjectToken';
  createdAt: Scalars['DateTime']['output'];
  displayToken: Scalars['String']['output'];
  environment: Environment;
  environmentId: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  project: Project;
  projectId: Scalars['String']['output'];
};

export type ProjectTokenCreateInput = {
  environmentId: Scalars['String']['input'];
  name: Scalars['String']['input'];
  projectId: Scalars['String']['input'];
};

export type ProjectTransferConfirmInput = {
  destinationWorkspaceId?: InputMaybe<Scalars['String']['input']>;
  ownershipTransferId: Scalars['String']['input'];
  projectId: Scalars['String']['input'];
};

export type ProjectTransferInitiateInput = {
  memberId: Scalars['String']['input'];
  projectId: Scalars['String']['input'];
};

export type ProjectTransferInput = {
  workspaceId: Scalars['String']['input'];
};

export type ProjectTransferToTeamInput = {
  teamId: Scalars['String']['input'];
};

export type ProjectUpdateInput = {
  baseEnvironmentId?: InputMaybe<Scalars['String']['input']>;
  /** Enable/disable pull request environments for PRs created by bots */
  botPrEnvironments?: InputMaybe<Scalars['Boolean']['input']>;
  description?: InputMaybe<Scalars['String']['input']>;
  /** Enable focused PR environments that only deploy services affected by changed files */
  focusedPrEnvironments?: InputMaybe<Scalars['Boolean']['input']>;
  isPublic?: InputMaybe<Scalars['Boolean']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  prDeploys?: InputMaybe<Scalars['Boolean']['input']>;
};

export type ProjectUsageProperty =
  | 'AGENT_TOKEN_USAGE'
  | 'BACKUP_USAGE'
  | 'CLOUD_AGENT_USAGE'
  | 'CONTAINER_USAGE'
  | 'CPU_USAGE'
  | 'CURRENT_USAGE'
  | 'DISK_USAGE'
  | 'ESTIMATED_USAGE'
  | 'MEMORY_USAGE'
  | 'NETWORK_USAGE'
  | 'OBJECT_STORAGE_USAGE'
  | 'SANDBOX_USAGE'
  | 'STORAGE_USAGE'
  | 'VM_USAGE';

export type ProjectVolumesConnection = {
  __typename?: 'ProjectVolumesConnection';
  edges: Array<ProjectVolumesConnectionEdge>;
  pageInfo: PageInfo;
};

export type ProjectVolumesConnectionEdge = {
  __typename?: 'ProjectVolumesConnectionEdge';
  cursor: Scalars['String']['output'];
  node: Volume;
};

export type ProjectWorkspaceMember = {
  __typename?: 'ProjectWorkspaceMember';
  email: Scalars['String']['output'];
  /** List of enabled 2FA methods (AUTHENTICATOR, PASSKEY) */
  enabledMethods: Array<TwoFactorMethodProjectWorkspace>;
  name?: Maybe<Scalars['String']['output']>;
  twoFactorAuthEnabled: Scalars['Boolean']['output'];
};

export type ProjectWorkspaceMembersResponse = {
  __typename?: 'ProjectWorkspaceMembersResponse';
  members: Array<ProjectWorkspaceMember>;
  projectId: Scalars['String']['output'];
  projectName: Scalars['String']['output'];
  workspaceId: Scalars['String']['output'];
};

export type ProjectsOrderBy =
  | 'CREATED_AT_DESC'
  | 'NAME_ASC'
  | 'UPDATED_AT_DESC';

export type ProviderAuth = Node & {
  __typename?: 'ProviderAuth';
  email: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  isAuthEnabled: Scalars['Boolean']['output'];
  metadata: Scalars['JSON']['output'];
  provider: Scalars['String']['output'];
  userId: Scalars['String']['output'];
};

export type PublicProjectInformation = {
  __typename?: 'PublicProjectInformation';
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
};

export type PublicProjectInvitation = InviteCode | ProjectInvitation;

export type PublicRuntime =
  | 'LEGACY'
  | 'UNSPECIFIED'
  | 'V2';

export type PublicStats = {
  __typename?: 'PublicStats';
  totalDeploymentsLastMonth: Scalars['Int']['output'];
  totalLogsLastMonth: Scalars['BigInt']['output'];
  totalProjects: Scalars['Int']['output'];
  totalRequestsLastMonth: Scalars['BigInt']['output'];
  totalServices: Scalars['Int']['output'];
  totalUsers: Scalars['Int']['output'];
};

export type PurgeCacheScope =
  | 'ALL'
  | 'HTML';

export type PurgeOnDeploy =
  | 'ALL'
  | 'HTML'
  | 'OFF';

export type PurgeServiceCacheInput = {
  environmentId: Scalars['String']['input'];
  scope: PurgeCacheScope;
  serviceId: Scalars['String']['input'];
};

export type Query = {
  __typename?: 'Query';
  /** Get all volume instances for a given volume */
  adminVolumeInstancesForVolume: Array<VolumeInstance>;
  /** Get unified AI usage for a workspace */
  agentUsage: AgentUsageSummary;
  /** Returns the platform feature flags enabled for the current user */
  allPlatformFeatureFlags: Array<PlatformFeatureFlagStatus>;
  /** Introspect the current API token and its accessible workspaces. */
  apiToken: ApiTokenContext;
  /** Gets all API tokens for the authenticated user. */
  apiTokens: QueryApiTokensConnection;
  /** Get an audit log by ID */
  auditLog: AuditLog;
  /** Get a list of all audit log event types and their description */
  auditLogEventTypeInfo: Array<AuditLogEventTypeInfo>;
  /** Gets audit logs for a workspace. */
  auditLogs: QueryAuditLogsConnection;
  /** Railway agent chat bindings (Slack/Discord scope → workspace) across the caller's workspaces. */
  botScopeBindings: Array<BotScopeBindingInfo>;
  /** Get the S3-compatible credentials for a bucket */
  bucketInstanceDetails?: Maybe<BucketInstanceDetails>;
  /** Get the S3-compatible credentials for a bucket */
  bucketS3Credentials: Array<BucketS3CompatibleCredentials>;
  /** Fetch logs for a build. Prefer `railqlQuery` (RailQL), which reads the same data with filtering, aggregation and paging: pass the environment's `environmentId` and a query such as `build_logs{deployment=<id>}`. See https://docs.railway.com/observability/railql */
  buildLogs: Array<Log>;
  /** Preview a canvas layout merge from one environment to another. Returns the merged state and the mutations needed to reach it. */
  canvasViewMergePreview: CanvasViewMergePreview;
  /** List published Railway changelog entries newest first, optionally filtered by a search query. */
  changelogEntries: Array<ChangelogEntry>;
  /** Fetch a single published Railway changelog entry by slug, including its Markdown content. */
  changelogEntry?: Maybe<ChangelogEntry>;
  /** A cloud agent by ID, within an environment. Null when the agent belongs to another one, so a caller cannot render an agent it has switched away from. */
  cloudAgent?: Maybe<CloudAgent>;
  /** A cloud agent checkpoint by ID. */
  cloudAgentCheckpoint: CloudAgentCheckpoint;
  /** Cloud agent checkpoints in an environment, newest first. */
  cloudAgentCheckpoints: QueryCloudAgentCheckpointsConnection;
  /** Shell and exec sessions running on a cloud agent's VM that you can reconnect to. Null if the agent has no running machine. */
  cloudAgentConsoleSessions?: Maybe<QueryCloudAgentConsoleSessionsConnection>;
  /** The names of a chat's outputs, each turn that put something out, as cloudAgentOutputName gave them. Requires permission to manage the agent. */
  cloudAgentOutputNames: Array<CloudAgentOutputName>;
  /** Read a task turn without waking the VM: the latest on the agent/session, or taskId's. */
  cloudAgentTask: CloudAgentTaskResult;
  /** The models a task in this environment can run on, and the default a new conversation starts on. */
  cloudAgentTaskModels: CloudAgentTaskModels;
  /** List task records in an environment, newest first. Filter to one agent, or with sessionId to one session's turns. */
  cloudAgentTasks: CloudAgentTaskPage;
  /** Cloud agents in an environment. */
  cloudAgents: Array<CloudAgent>;
  /** Get compliance agreements for a workspace including HIPAA BAA and GDPR DPA status. */
  complianceAgreements: ComplianceAgreementsInfo;
  /** Fetch details for a custom domain */
  customDomain: CustomDomain;
  /** Checks if a custom domain is available. */
  customDomainAvailable: DomainAvailable;
  /** Progress of the HA password rotation running for a cluster, or null when none is. */
  databasePasswordRotationProgress?: Maybe<DatabasePasswordRotationProgress>;
  /** Find a single deployment */
  deployment: Deployment;
  /** Get the deployment events for a deployment */
  deploymentEvents: QueryDeploymentEventsConnection;
  /** Get the deployment instance executions for a deployment. */
  deploymentInstanceExecutions: QueryDeploymentInstanceExecutionsConnection;
  /** Fetch logs for a deployment. Prefer `railqlQuery` (RailQL), which reads the same data with filtering, aggregation and paging: pass the environment's `environmentId` and a query such as `logs{deployment=<id>}`. See https://docs.railway.com/observability/railql */
  deploymentLogs: Array<Log>;
  /** Find a single DeploymentSnapshot */
  deploymentSnapshot?: Maybe<DeploymentSnapshot>;
  /** All deployment triggers. */
  deploymentTriggers: QueryDeploymentTriggersConnection;
  /** Get all deployments */
  deployments: QueryDeploymentsConnection;
  /** The cloud agent `ssh dev.new` lands you in, or null when the next connection will create one. */
  devNewLandingTarget?: Maybe<CloudAgent>;
  /** Fetch individual DNS query logs for an environment. Prefer `railqlQuery` (RailQL), which reads the same data with filtering, aggregation and paging: pass the environment's `environmentId` and a query such as `dns{service=api}`. See https://docs.railway.com/observability/railql */
  dnsQueryLogs: Array<DnsQueryLog>;
  /**
   * Domain with status
   * @deprecated Use the `status` field within the `domain` query instead
   */
  domainStatus: DomainWithStatus;
  /** All domains for a service instance */
  domains: AllDomains;
  /** Preview HA static egress IPs that would be assigned without persisting */
  egressGatewayHAPreview: Array<EgressGateway>;
  /** Preview legacy static egress IP that would be assigned without persisting */
  egressGatewayLegacyPreview: Array<EgressGateway>;
  /** All egress gateways assigned to a service instance */
  egressGateways: Array<EgressGateway>;
  /** Find a single environment */
  environment: Environment;
  /** Returns the status or completed result of an asynchronous RailwayChangeSet apply. */
  environmentChangeSetApply: ChangeSetApplyResult;
  /** Whether any service in the environment is on legacy static egress (not HA). Used to surface the HA migration banner. */
  environmentHasLegacyStaticEgress: Scalars['Boolean']['output'];
  /** Settled history for an environment (system events + terminal operations), newest first. Cursor-paginated. */
  environmentHistory: ProjectHistoryConnection;
  /** Fetch logs for a project environment. Build logs are excluded unless a snapshot ID is explicitly provided in the filter. Prefer `railqlQuery` (RailQL), which reads the same data with filtering, aggregation and paging: pass the environment's `environmentId` and a query such as `logs{service=api level=error}`. See https://docs.railway.com/observability/railql */
  environmentLogs: Array<Log>;
  /** Get a single environment patch by ID */
  environmentPatch: EnvironmentPatch;
  /** Get the patches for an environment */
  environmentPatches: QueryEnvironmentPatchesConnection;
  /** Pending project-mutating work for an environment. Unions registered OperationSources (patches, standalone deploys) and returns parent rows only — not a stored inbox. */
  environmentPendingWork: Array<ProjectOperation>;
  /** Get the latest staged commit for a single environment. */
  environmentStagedChanges: EnvironmentPatch;
  /** Gets all environments for a project. */
  environments: QueryEnvironmentsConnection;
  /** Get the estimated total cost of the project at the end of the current billing cycle. If no `startDate` is provided, the usage for the current billing period of the project owner is returned. */
  estimatedUsage: Array<EstimatedUsage>;
  /** Gets the events for a project. */
  events: QueryEventsConnection;
  /** Get the workspaces the user doesn't belong to, but needs access (like when invited to a project) */
  externalWorkspaces: Array<ExternalWorkspace>;
  /** Get information about a specific function runtime */
  functionRuntime: FunctionRuntime;
  /** List available function runtimes */
  functionRuntimes: Array<FunctionRuntime>;
  /** Checks if user has access to GitHub repository */
  gitHubRepoAccessAvailable: GitHubAccess;
  /** Gets SSH public keys from the authenticated user's GitHub account. */
  gitHubSshKeys: Array<GitHubSshKey>;
  /** Check if a repo name is available */
  githubIsRepoNameAvailable: Scalars['Boolean']['output'];
  /** Get info for a GitHub pull request */
  githubPRInfo?: Maybe<GitHubPrInfo>;
  /** Get info for a GitHub pull request, including fetch errors */
  githubPRInfoResult: GitHubPrInfoResult;
  /** Checks if user has access to GitHub repository */
  githubRepo: GitHubRepoWithoutInstallation;
  /** Get branches for a GitHub repo that the authenticated user has access to */
  githubRepoBranches: Array<GitHubBranch>;
  /** Get a list of repos for a user that Railway has access to */
  githubRepos: Array<GitHubRepo>;
  /** Get a list of scopes the user has installed the installation to */
  githubWritableScopes: Array<Scalars['String']['output']>;
  /** Get HTTP request duration metrics for a service (avg, p50, p90, p95, p99). Prefer `railqlQuery` (RailQL), which reads the same data with filtering, aggregation and paging: pass the environment's `environmentId` and a query such as `http{service=api} rollup histogram(total_duration) | p95`. See https://docs.railway.com/observability/railql */
  httpDurationMetrics: HttpDurationMetricsResult;
  /** Fetch HTTP logs for a deployment. Prefer `railqlQuery` (RailQL), which reads the same data with filtering, aggregation and paging: pass the environment's `environmentId` and a query such as `http{deployment=<id>}`. See https://docs.railway.com/observability/railql */
  httpLogs: Array<HttpLog>;
  /** Get HTTP request metrics for a service. Prefer `railqlQuery` (RailQL), which reads the same data with filtering, aggregation and paging: pass the environment's `environmentId` and a query such as `http{service=api} rollup count`. See https://docs.railway.com/observability/railql */
  httpMetrics: HttpMetricsResult;
  /** Get HTTP request metrics for a service, grouped by status code. Prefer `railqlQuery` (RailQL), which reads the same data with filtering, aggregation and paging: pass the environment's `environmentId` and a query such as `http{service=api} rollup count by http_status`. See https://docs.railway.com/observability/railql */
  httpMetricsGroupedByStatus: Array<HttpMetricsByStatusResult>;
  /** Get an invite code by the code */
  inviteCode: InviteCode;
  /** Where a waiting CLI login session was started. Null when the session does not exist or was already verified. */
  loginSessionOrigin?: Maybe<LoginSessionOrigin>;
  /** Gets the authenticated user. */
  me: User;
  /** Get metrics for a project, environment, and service. Prefer `railqlQuery` (RailQL), which reads the same data with filtering, aggregation and paging: pass the environment's `environmentId` and a query such as `metric railway.cpu.time{service=api} | sum | rate`. See https://docs.railway.com/observability/railql */
  metrics: Array<MetricsResult>;
  /** Cloud agents you own, across every project and environment you can reach. The dashboard can also request workspace Scratchpad agents. Answers "where are my agents" in one request; `cloudAgents` needs one call per environment. Machine fields (`status`, `domain`, `domains`) read the last observed state in batched queries, so selecting them across many environments is fine. */
  myCloudAgents: Array<CloudAgent>;
  /** The point-in-time window a MySQL service's binlog archive can restore to, resolved from the archive bucket: the oldest full backup (floor), the newest shipped binlog (ceiling) and every full backup's timestamp. archiveConfigured is false when the service carries no complete BINLOG_ARCHIVE_* contract. */
  mysqlPitrRestorableWindow: MysqlPitrRestorableWindow;
  /** Fetch individual network flow logs for an environment. Prefer `railqlQuery` (RailQL), which reads the same data with filtering, aggregation and paging: pass the environment's `environmentId` and a query such as `flows{service=api}`. See https://docs.railway.com/observability/railql */
  networkFlowLogs: Array<NetworkFlowLog>;
  /** Gets notification deliveries for the authenticated user */
  notificationDeliveries: QueryNotificationDeliveriesConnection;
  /** Gets a notification delivery by ID for the authenticated user */
  notificationDelivery?: Maybe<NotificationDelivery>;
  /** Get all notification rules for a workspace and project */
  notificationRules: Array<NotificationRule>;
  /** Get all observability dashboards for an environment */
  observabilityDashboards: QueryObservabilityDashboardsConnection;
  /** Gets all passkeys for the authenticated user */
  passkeys: QueryPasskeysConnection;
  /** The authenticated user's unconfirmed email change, if there is one. */
  pendingEmailChange?: Maybe<PendingEmailChange>;
  /** Live replication health for an HA database cluster (Postgres HA, MySQL HA). Use it to gate the Enable/Disable PITR buttons so a rollout can't start while a member is too far behind to rejoin. Returns null when the service isn't an HA root. */
  pitrHaClusterReplicationHealth?: Maybe<PitrHaClusterReplicationHealth>;
  /** One-shot read of the current progress of a PITR enable/disable rollout on an HA database cluster. Use it to rehydrate state on page load, then poll this field for updates. Returns null when no rollout has run recently. */
  pitrHaWorkflowProgress?: Maybe<PitrHaWorkflowProgress>;
  /** Get the current status of the platform */
  platformStatus: PlatformStatus;
  /** One Postgres HA cluster's uptime SLI over the last N days: its row, its windows, its daily rollups. The cluster is named by any of its member services, since an environment can hold more than one. Errors when the service is not part of a Postgres HA cluster. */
  postgresHaClusterUptime: PostgresHaUptimeClusterReport;
  /** Get the email preferences for a user */
  preferences: Preferences;
  /** Get a private network endpoint for a service instance. */
  privateNetworkEndpoint?: Maybe<PrivateNetworkEndpoint>;
  /** Check if an endpoint name is available. */
  privateNetworkEndpointNameAvailable: Scalars['Boolean']['output'];
  /** List private networks for an environment. */
  privateNetworks: Array<PrivateNetwork>;
  /** Get a project by ID */
  project: Project;
  /** Get comprehensive compliance information for a project including 2FA status, member permissions, backup schedules, and compliance agreements. Requires workspace API token with admin access. */
  projectCompliance: ProjectComplianceInfo;
  /** The authenticated user's favorited project ids in a workspace, in the order the Favorites row should render them. Defaults to the order they were starred in. */
  projectFavorites: Array<Scalars['String']['output']>;
  /** Get a project invitation by code */
  projectInvitation: PublicProjectInvitation;
  /** Get invitations for a project */
  projectInvitations: Array<ProjectInvitation>;
  /** Get an invite code for a project for a specifc role */
  projectInviteCode: InviteCode;
  /** Gets users who belong to a project along with their role */
  projectMembers: Array<ProjectMember>;
  /** Get resource access rules for project-specific actions */
  projectResourceAccess: ProjectResourceAccess;
  /** Get paginated usage grouped by project and service for a workspace. */
  projectServiceUsage: ProjectServiceUsagePage;
  /** Get a single project token by the value in the header */
  projectToken: ProjectToken;
  /** Get all project tokens for a project */
  projectTokens: QueryProjectTokensConnection;
  /** Get workspace members for a project with 2FA details */
  projectWorkspaceMembers: ProjectWorkspaceMembersResponse;
  /** Gets all projects for a user or workspace. */
  projects: QueryProjectsConnection;
  /** Fetch multiple projects by id. Skips ids the caller cannot access (does not throw on partial denial). Intended for batched dashboard hydration of a small viewport-sized set of cards. */
  projectsByIds: Array<Project>;
  /** Get public Railway stats. */
  publicStats: PublicStats;
  /** Evaluates a RailQL expression over exactly one of an environment or a workspace. A query that fails to compile, resolve or run is an error with `extensions.code` `RAILQL_QUERY_ERROR` and its problems in `extensions.diagnostics`, each shaped like `RailqlDiagnostic`. A workspace's usage needs the agent dashboard; a caller without it gets `RAILQL_NOT_ENABLED` */
  railqlQuery: RailqlResult;
  /** The metrics and event sources a RailQL query may reference, for exactly one of an environment or a workspace */
  railqlSchema: RailqlSchema;
  /** Compiles a RailQL query against exactly one of an environment or a workspace, and resolves its names without running it. Problems with the query come back in `diagnostics`, not as an error */
  railqlValidate: RailqlValidation;
  /** Get a Railway domain by ID */
  railwayDomain: RailwayDomain;
  /** Get a Railway domain by its domain name within a workspace */
  railwayDomainByName: RailwayDomain;
  /** List DNS records for a Railway domain */
  railwayDomainDnsRecords: Array<RailwayDomainDnsRecord>;
  /** Whether email forwarding can be offered on this domain, or why it can't. */
  railwayDomainEmailForwardingEligibility: RailwayDomainEmailForwardingEligibility;
  /** Caps the forwarding UI surfaces before a rule is rejected server-side. Pass workspaceId for that workspace's alias allowance; without it the highest plan's is returned. */
  railwayDomainEmailForwardingLimits: RailwayDomainEmailForwardingLimits;
  /** List email forwarding rules for a Railway domain */
  railwayDomainEmailForwardingRules: Array<RailwayDomainEmailForwardingRule>;
  /** Get Railway domains for a workspace */
  railwayDomains: Array<RailwayDomain>;
  /** Gets the ReferralInfo for the authenticated user. */
  referralInfo: ReferralInfo;
  /** List available regions */
  regions: Array<Region>;
  /** Get resource access for the current user or workspace */
  resourceAccess: ResourceAccess;
  /** Get a sandbox by id. */
  sandbox?: Maybe<Sandbox>;
  /** List named sandbox checkpoints in an environment. */
  sandboxCheckpoints: Array<SandboxCheckpoint>;
  /** Resumable sessions inside a sandbox — interactive shells and one-off exec commands, live or recently exited. Null when the sandbox can't report them (e.g. its vm-init predates session listing). */
  sandboxSessions?: Maybe<QuerySandboxSessionsConnection>;
  /** Get a template's build state by id (the recipe content hash). READY once its checkpoint exists; BUILDING/FAILED reflect the build workflow. */
  sandboxTemplateBuild: SandboxTemplateBuild;
  /** List sandboxes in an environment, newest first. Passing first/after paginates; omitting them returns the full list. */
  sandboxes: QuerySandboxesConnection;
  /** Get a service by ID */
  service: Service;
  /** Checks if a service domain is available */
  serviceDomainAvailable: DomainAvailable;
  /** Get a service instance belonging to a service and environment */
  serviceInstance: ServiceInstance;
  /** Returns the auto-deploy status for a service instance, including whether it can be enabled. */
  serviceInstanceAutoDeployStatus: ServiceInstanceAutoDeployStatus;
  /** Check if the upstream repo for a service has an update available */
  serviceInstanceIsUpdatable: Scalars['Boolean']['output'];
  /** Get the service instance resource limit overrides (null if no overrides set) */
  serviceInstanceLimitOverride?: Maybe<Scalars['ServiceInstanceLimit']['output']>;
  /** Get the merged resource limits for a service instance (includes plan defaults) */
  serviceInstanceLimits: Scalars['ServiceInstanceLimit']['output'];
  /** Gets all sessions for authenticated user. */
  sessions: QuerySessionsConnection;
  /** Fetch a single signal by owner scope and name. */
  signal?: Maybe<Signal>;
  /** Recent audit log entries for a signal. */
  signalChanges: Array<SignalChange>;
  /** Evaluate a signal against an evaluation context (pure resolution; does not mutate registry state). */
  signalEvaluate: SignalEvaluation;
  /** List signals registered for an owner scope. */
  signals: Array<Signal>;
  /** Gets SSH public keys. If workspaceId is provided, returns the keys owned by that workspace (requires workspace MEMBER access). Under a workspace-scoped API token, workspaceId defaults to the token's workspace when omitted; otherwise returns the authenticated user's personal keys. */
  sshPublicKeys: QuerySshPublicKeysConnection;
  /** Details for an SSH signup confirm page: the SSH key fingerprint to verify before binding it to the account, and the trial box it owns if any. */
  sshSignupInfo: SshSignupInfo;
  /** All TCP proxies for a service instance */
  tcpProxies: Array<TcpProxy>;
  /**
   * Find a team by ID
   * @deprecated Teams are now workspaces. Use the workspace query instead.
   */
  team: Team;
  /**
   * Get all templates for a team.
   * @deprecated Use templates instead - teams are now workspaces
   */
  teamTemplates: QueryTeamTemplatesConnection;
  /** Get a template by code or ID or GitHub owner and repo. */
  template: Template;
  /** Get the metrics for a template. */
  templateMetrics: TemplateMetrics;
  /** Search published templates using the backend-ranked template search index. */
  templateSearch: QueryTemplateSearchConnection;
  /** Get the source template for a project. */
  templateSourceForProject?: Maybe<Template>;
  /** Get all published templates. */
  templates: QueryTemplatesConnection;
  /** Count all published templates. */
  templatesCount: Scalars['Int']['output'];
  /** The spans of one trace, oldest first. Only spans belonging to the environment are returned. Prefer `railqlQuery` (RailQL), which reads the same data with filtering, aggregation and paging: pass the environment's `environmentId` and a query such as `spans{trace_id=<id>}`. See https://docs.railway.com/observability/railql */
  trace: Array<TraceSpan>;
  /** Traces of an environment with at least one span matching the filter, newest first. Prefer `railqlQuery` (RailQL), which reads the same data with filtering, aggregation and paging: pass the environment's `environmentId` and a query such as `traces{service=api}`. See https://docs.railway.com/observability/railql */
  traces: Array<TraceSummary>;
  /** Span activity per service of an environment within retention; a service absent from the list has produced no spans at all */
  tracingStatus: Array<ServiceTracingStatus>;
  /** Get all trusted domains for a workspace */
  trustedDomains: QueryTrustedDomainsConnection;
  /** Gets the TwoFactorInfo for the authenticated user. */
  twoFactorInfo: TwoFactorInfo;
  /** Get the usage for a single project or all projects for a user/workspace. If no `projectId` or `workspaceId` is provided, the usage for the current user is returned. If no `startDate` is provided, the usage for the current billing period of the project owner is returned. */
  usage: Array<AggregatedUsage>;
  /**
   * Get the total kickback earnings for a user.
   * @deprecated This field is deprecated and will be removed in future versions.
   */
  userKickbackEarnings: UserKickbackEarnings;
  /** Get the public profile for a user */
  userProfile: UserProfileResponse;
  /**
   * Get all templates for the current user.
   * @deprecated Users don't have personal templates anymore, they belong to their team now
   */
  userTemplates: QueryUserTemplatesConnection;
  /** Validates an edge ruleset without writing it — returns the same diagnostics updateServiceEdgeRules would reject with (empty list = valid). For live feedback in rule editors. */
  validateServiceEdgeRules: Array<EdgeRuleDiagnostic>;
  /** All variables by pluginId or serviceId. If neither are provided, all shared variables are returned. */
  variables: Scalars['EnvironmentVariables']['output'];
  /** All rendered variables that are required for a service deployment. */
  variablesForServiceDeployment: Scalars['EnvironmentVariables']['output'];
  /** Get a single volume instance by id */
  volumeInstance: VolumeInstance;
  /** List backups of a volume instance */
  volumeInstanceBackupList: Array<VolumeInstanceBackup>;
  /** List backups schedules of a volume instance */
  volumeInstanceBackupScheduleList: Array<VolumeInstanceBackupSchedule>;
  /** Estimated disk space a point-in-time restore to this target needs, and whether it fits your plan's largest volume. Returns null when no estimate is available. */
  volumeInstancePitrRestoreEstimate?: Maybe<PitrRestoreScratchEstimate>;
  /** Gets the status of a workflow */
  workflowStatus: WorkflowResult;
  /** Get the workspace */
  workspace: Workspace;
  /** Lists API tokens scoped to a workspace. Requires workspace admin access. */
  workspaceApiTokens: QueryWorkspaceApiTokensConnection;
  /** Find a workspace by invite code */
  workspaceByCode: Workspace;
  /** Gets all identity providers of a workspace */
  workspaceIdentityProviders: QueryWorkspaceIdentityProvidersConnection;
  /** Get the policies for a workspace */
  workspacePolicy?: Maybe<WorkspacePolicy>;
  /** List deploy sources that can be added to a workspace policy. */
  workspacePolicySelectableDeploySources: Array<WorkspacePolicySelectableDeploySource>;
  /** Get all templates for a workspace. */
  workspaceTemplates: QueryWorkspaceTemplatesConnection;
  /** Workspace-wide SUM of the same UI usage rollup as `usage` grouped by project. Use this for the usage-page header so it does not wait on per-project rows. Deleted projects that still bill are included when `includeDeleted` is true. */
  workspaceUsageTotals: Array<AggregatedUsage>;
  /** Details for the X build claim page: the build, whether it can be claimed, and whether the caller's connected X account owns it. */
  xAgentClaimInfo: XAgentClaimInfo;
};


export type QueryAdminVolumeInstancesForVolumeArgs = {
  volumeId: Scalars['String']['input'];
};


export type QueryAgentUsageArgs = {
  workspaceId: Scalars['String']['input'];
};


export type QueryApiTokensArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryAuditLogArgs = {
  id: Scalars['String']['input'];
  workspaceId: Scalars['String']['input'];
};


export type QueryAuditLogsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<AuditLogFilterInput>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  sort?: InputMaybe<SortOrder>;
  workspaceId: Scalars['String']['input'];
};


export type QueryBucketInstanceDetailsArgs = {
  bucketId: Scalars['String']['input'];
  environmentId: Scalars['String']['input'];
};


export type QueryBucketS3CredentialsArgs = {
  bucketId: Scalars['String']['input'];
  environmentId: Scalars['String']['input'];
  projectId: Scalars['String']['input'];
  readOnly?: InputMaybe<Scalars['Boolean']['input']>;
};


export type QueryBuildLogsArgs = {
  deploymentId: Scalars['String']['input'];
  endDate?: InputMaybe<Scalars['DateTime']['input']>;
  filter?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  startDate?: InputMaybe<Scalars['DateTime']['input']>;
};


export type QueryCanvasViewMergePreviewArgs = {
  sourceEnvironmentId: Scalars['String']['input'];
  targetEnvironmentId: Scalars['String']['input'];
};


export type QueryChangelogEntriesArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  query?: InputMaybe<Scalars['String']['input']>;
};


export type QueryChangelogEntryArgs = {
  slug: Scalars['String']['input'];
};


export type QueryCloudAgentArgs = {
  environmentId: Scalars['ID']['input'];
  id: Scalars['ID']['input'];
};


export type QueryCloudAgentCheckpointArgs = {
  id: Scalars['ID']['input'];
};


export type QueryCloudAgentCheckpointsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  environmentId: Scalars['ID']['input'];
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCloudAgentConsoleSessionsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  cloudAgentId: Scalars['ID']['input'];
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryCloudAgentOutputNamesArgs = {
  cloudAgentId: Scalars['ID']['input'];
  sessionId: Scalars['String']['input'];
};


export type QueryCloudAgentTaskArgs = {
  cloudAgentId: Scalars['String']['input'];
  sessionId: Scalars['String']['input'];
  taskId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryCloudAgentTaskModelsArgs = {
  environmentId: Scalars['String']['input'];
  projectId: Scalars['String']['input'];
};


export type QueryCloudAgentTasksArgs = {
  cloudAgentId?: InputMaybe<Scalars['String']['input']>;
  cursor?: InputMaybe<Scalars['String']['input']>;
  environmentId: Scalars['String']['input'];
  limit?: InputMaybe<Scalars['Int']['input']>;
  sessionId?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<CloudAgentTaskStatus>;
};


export type QueryCloudAgentsArgs = {
  archived?: InputMaybe<Scalars['Boolean']['input']>;
  environmentId: Scalars['ID']['input'];
  mine?: InputMaybe<Scalars['Boolean']['input']>;
};


export type QueryComplianceAgreementsArgs = {
  workspaceId: Scalars['String']['input'];
};


export type QueryCustomDomainArgs = {
  id: Scalars['String']['input'];
  projectId: Scalars['String']['input'];
};


export type QueryCustomDomainAvailableArgs = {
  domain: Scalars['String']['input'];
};


export type QueryDatabasePasswordRotationProgressArgs = {
  environmentId: Scalars['String']['input'];
  readOnly?: InputMaybe<Scalars['Boolean']['input']>;
  serviceId: Scalars['String']['input'];
};


export type QueryDeploymentArgs = {
  id: Scalars['String']['input'];
};


export type QueryDeploymentEventsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  id: Scalars['String']['input'];
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryDeploymentInstanceExecutionsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  input: DeploymentInstanceExecutionListInput;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryDeploymentLogsArgs = {
  deploymentId: Scalars['String']['input'];
  endDate?: InputMaybe<Scalars['DateTime']['input']>;
  filter?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  startDate?: InputMaybe<Scalars['DateTime']['input']>;
};


export type QueryDeploymentSnapshotArgs = {
  deploymentId: Scalars['String']['input'];
};


export type QueryDeploymentTriggersArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  environmentId: Scalars['String']['input'];
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  projectId: Scalars['String']['input'];
  serviceId: Scalars['String']['input'];
};


export type QueryDeploymentsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  input: DeploymentListInput;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryDnsQueryLogsArgs = {
  afterDate?: InputMaybe<Scalars['String']['input']>;
  afterLimit?: InputMaybe<Scalars['Int']['input']>;
  anchorDate?: InputMaybe<Scalars['String']['input']>;
  beforeDate?: InputMaybe<Scalars['String']['input']>;
  beforeLimit?: InputMaybe<Scalars['Int']['input']>;
  deploymentInstanceId?: InputMaybe<Scalars['String']['input']>;
  environmentId: Scalars['String']['input'];
  filter?: InputMaybe<Scalars['String']['input']>;
  serviceId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryDomainStatusArgs = {
  id: Scalars['String']['input'];
  projectId: Scalars['String']['input'];
};


export type QueryDomainsArgs = {
  environmentId: Scalars['String']['input'];
  projectId: Scalars['String']['input'];
  serviceId: Scalars['String']['input'];
};


export type QueryEgressGatewayHaPreviewArgs = {
  environmentId: Scalars['String']['input'];
  serviceId: Scalars['String']['input'];
};


export type QueryEgressGatewayLegacyPreviewArgs = {
  environmentId: Scalars['String']['input'];
  serviceId: Scalars['String']['input'];
};


export type QueryEgressGatewaysArgs = {
  environmentId: Scalars['String']['input'];
  serviceId: Scalars['String']['input'];
};


export type QueryEnvironmentArgs = {
  id: Scalars['String']['input'];
  projectId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryEnvironmentChangeSetApplyArgs = {
  environmentId: Scalars['String']['input'];
  id: Scalars['String']['input'];
};


export type QueryEnvironmentHasLegacyStaticEgressArgs = {
  environmentId: Scalars['String']['input'];
};


export type QueryEnvironmentHistoryArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  environmentId: Scalars['String']['input'];
  filter?: InputMaybe<HistoryFilterInput>;
  first?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryEnvironmentLogsArgs = {
  afterDate?: InputMaybe<Scalars['String']['input']>;
  afterLimit?: InputMaybe<Scalars['Int']['input']>;
  anchorDate?: InputMaybe<Scalars['String']['input']>;
  beforeDate?: InputMaybe<Scalars['String']['input']>;
  beforeLimit?: InputMaybe<Scalars['Int']['input']>;
  environmentId: Scalars['String']['input'];
  filter?: InputMaybe<Scalars['String']['input']>;
};


export type QueryEnvironmentPatchArgs = {
  environmentId?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['String']['input'];
};


export type QueryEnvironmentPatchesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  environmentId: Scalars['String']['input'];
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryEnvironmentPendingWorkArgs = {
  environmentId: Scalars['String']['input'];
};


export type QueryEnvironmentStagedChangesArgs = {
  environmentId: Scalars['String']['input'];
};


export type QueryEnvironmentsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  isEphemeral?: InputMaybe<Scalars['Boolean']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  projectId: Scalars['String']['input'];
};


export type QueryEstimatedUsageArgs = {
  includeDeleted?: InputMaybe<Scalars['Boolean']['input']>;
  measurements: Array<MetricMeasurement>;
  projectId?: InputMaybe<Scalars['String']['input']>;
  workspaceId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryEventsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  environmentId?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<EventFilterInput>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  projectId: Scalars['String']['input'];
};


export type QueryExternalWorkspacesArgs = {
  projectId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryFunctionRuntimeArgs = {
  name: FunctionRuntimeName;
};


export type QueryGitHubRepoAccessAvailableArgs = {
  fullRepoName: Scalars['String']['input'];
};


export type QueryGithubIsRepoNameAvailableArgs = {
  fullRepoName: Scalars['String']['input'];
};


export type QueryGithubPrInfoArgs = {
  prNumber: Scalars['Int']['input'];
  serviceId: Scalars['String']['input'];
};


export type QueryGithubPrInfoResultArgs = {
  prNumber: Scalars['Int']['input'];
  serviceId: Scalars['String']['input'];
};


export type QueryGithubRepoArgs = {
  fullRepoName: Scalars['String']['input'];
};


export type QueryGithubRepoBranchesArgs = {
  owner: Scalars['String']['input'];
  repo: Scalars['String']['input'];
};


export type QueryHttpDurationMetricsArgs = {
  endDate: Scalars['DateTime']['input'];
  environmentId: Scalars['String']['input'];
  method?: InputMaybe<Scalars['String']['input']>;
  path?: InputMaybe<Scalars['String']['input']>;
  serviceId: Scalars['String']['input'];
  startDate: Scalars['DateTime']['input'];
  statusCode?: InputMaybe<Scalars['Int']['input']>;
  stepSeconds?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryHttpLogsArgs = {
  afterDate?: InputMaybe<Scalars['String']['input']>;
  afterLimit?: InputMaybe<Scalars['Int']['input']>;
  anchorDate?: InputMaybe<Scalars['String']['input']>;
  beforeDate?: InputMaybe<Scalars['String']['input']>;
  beforeLimit?: InputMaybe<Scalars['Int']['input']>;
  deploymentId: Scalars['String']['input'];
  filter?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryHttpMetricsArgs = {
  endDate: Scalars['DateTime']['input'];
  environmentId: Scalars['String']['input'];
  method?: InputMaybe<Scalars['String']['input']>;
  path?: InputMaybe<Scalars['String']['input']>;
  serviceId: Scalars['String']['input'];
  startDate: Scalars['DateTime']['input'];
  statusCode?: InputMaybe<Scalars['Int']['input']>;
  stepSeconds?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryHttpMetricsGroupedByStatusArgs = {
  endDate: Scalars['DateTime']['input'];
  environmentId: Scalars['String']['input'];
  method?: InputMaybe<Scalars['String']['input']>;
  path?: InputMaybe<Scalars['String']['input']>;
  serviceId: Scalars['String']['input'];
  startDate: Scalars['DateTime']['input'];
  stepSeconds?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryInviteCodeArgs = {
  code: Scalars['String']['input'];
};


export type QueryLoginSessionOriginArgs = {
  code: Scalars['String']['input'];
};


export type QueryMetricsArgs = {
  averagingWindowSeconds?: InputMaybe<Scalars['Int']['input']>;
  endDate?: InputMaybe<Scalars['DateTime']['input']>;
  environmentId?: InputMaybe<Scalars['String']['input']>;
  groupBy?: InputMaybe<Array<MetricTag>>;
  includeDeleted?: InputMaybe<Scalars['Boolean']['input']>;
  measurements: Array<MetricMeasurement>;
  projectId?: InputMaybe<Scalars['String']['input']>;
  sampleRateSeconds?: InputMaybe<Scalars['Int']['input']>;
  serviceId?: InputMaybe<Scalars['String']['input']>;
  startDate: Scalars['DateTime']['input'];
  volumeId?: InputMaybe<Scalars['String']['input']>;
  volumeInstanceExternalId?: InputMaybe<Scalars['String']['input']>;
  workspaceId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryMyCloudAgentsArgs = {
  archived?: InputMaybe<Scalars['Boolean']['input']>;
};


export type QueryMysqlPitrRestorableWindowArgs = {
  environmentId: Scalars['String']['input'];
  serviceId: Scalars['String']['input'];
};


export type QueryNetworkFlowLogsArgs = {
  afterDate?: InputMaybe<Scalars['String']['input']>;
  afterLimit?: InputMaybe<Scalars['Int']['input']>;
  anchorDate?: InputMaybe<Scalars['String']['input']>;
  beforeDate?: InputMaybe<Scalars['String']['input']>;
  beforeLimit?: InputMaybe<Scalars['Int']['input']>;
  deploymentInstanceId?: InputMaybe<Scalars['String']['input']>;
  environmentId: Scalars['String']['input'];
  filter?: InputMaybe<Scalars['String']['input']>;
  serviceId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryNotificationDeliveriesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  filter?: InputMaybe<NotificationDeliveryFilterInput>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryNotificationDeliveryArgs = {
  id: Scalars['String']['input'];
};


export type QueryNotificationRulesArgs = {
  projectId?: InputMaybe<Scalars['String']['input']>;
  workspaceId: Scalars['String']['input'];
};


export type QueryObservabilityDashboardsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  environmentId: Scalars['String']['input'];
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryPasskeysArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryPitrHaClusterReplicationHealthArgs = {
  environmentId: Scalars['String']['input'];
  rootServiceId: Scalars['String']['input'];
};


export type QueryPitrHaWorkflowProgressArgs = {
  environmentId: Scalars['String']['input'];
  rootServiceId: Scalars['String']['input'];
};


export type QueryPostgresHaClusterUptimeArgs = {
  days?: InputMaybe<Scalars['Int']['input']>;
  environmentId: Scalars['String']['input'];
  serviceId: Scalars['String']['input'];
};


export type QueryPreferencesArgs = {
  token?: InputMaybe<Scalars['String']['input']>;
};


export type QueryPrivateNetworkEndpointArgs = {
  environmentId: Scalars['String']['input'];
  privateNetworkId: Scalars['String']['input'];
  serviceId: Scalars['String']['input'];
};


export type QueryPrivateNetworkEndpointNameAvailableArgs = {
  environmentId: Scalars['String']['input'];
  prefix: Scalars['String']['input'];
  privateNetworkId: Scalars['String']['input'];
};


export type QueryPrivateNetworksArgs = {
  environmentId: Scalars['String']['input'];
};


export type QueryProjectArgs = {
  id: Scalars['String']['input'];
};


export type QueryProjectComplianceArgs = {
  projectId: Scalars['String']['input'];
};


export type QueryProjectFavoritesArgs = {
  orderBy?: InputMaybe<ProjectsOrderBy>;
  workspaceId: Scalars['String']['input'];
};


export type QueryProjectInvitationArgs = {
  code: Scalars['String']['input'];
};


export type QueryProjectInvitationsArgs = {
  id: Scalars['String']['input'];
};


export type QueryProjectInviteCodeArgs = {
  projectId: Scalars['String']['input'];
  role: ProjectRole;
};


export type QueryProjectMembersArgs = {
  projectId: Scalars['String']['input'];
};


export type QueryProjectResourceAccessArgs = {
  projectId: Scalars['String']['input'];
};


export type QueryProjectServiceUsageArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  endDate: Scalars['DateTime']['input'];
  first?: InputMaybe<Scalars['Int']['input']>;
  includeDeleted?: InputMaybe<Scalars['Boolean']['input']>;
  measurements: Array<MetricMeasurement>;
  startDate: Scalars['DateTime']['input'];
  workspaceId: Scalars['String']['input'];
};


export type QueryProjectTokensArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  projectId: Scalars['String']['input'];
};


export type QueryProjectWorkspaceMembersArgs = {
  projectId: Scalars['String']['input'];
};


export type QueryProjectsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  includeDeleted?: InputMaybe<Scalars['Boolean']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  orderBy?: InputMaybe<ProjectsOrderBy>;
  userId?: InputMaybe<Scalars['String']['input']>;
  workspaceId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryProjectsByIdsArgs = {
  ids: Array<Scalars['String']['input']>;
};


export type QueryRailqlQueryArgs = {
  endDate?: InputMaybe<Scalars['DateTime']['input']>;
  environmentId?: InputMaybe<Scalars['String']['input']>;
  histogram?: InputMaybe<RailqlHistogramInput>;
  query: Scalars['String']['input'];
  rows?: InputMaybe<RailqlRowsInput>;
  startDate: Scalars['DateTime']['input'];
  stepSeconds?: InputMaybe<Scalars['Int']['input']>;
  workspaceId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryRailqlSchemaArgs = {
  environmentId?: InputMaybe<Scalars['String']['input']>;
  workspaceId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryRailqlValidateArgs = {
  environmentId?: InputMaybe<Scalars['String']['input']>;
  query: Scalars['String']['input'];
  workspaceId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryRailwayDomainArgs = {
  id: Scalars['String']['input'];
};


export type QueryRailwayDomainByNameArgs = {
  domain: Scalars['String']['input'];
  workspaceId: Scalars['String']['input'];
};


export type QueryRailwayDomainDnsRecordsArgs = {
  domain: Scalars['String']['input'];
  workspaceId: Scalars['String']['input'];
};


export type QueryRailwayDomainEmailForwardingEligibilityArgs = {
  domain: Scalars['String']['input'];
  workspaceId: Scalars['String']['input'];
};


export type QueryRailwayDomainEmailForwardingLimitsArgs = {
  workspaceId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryRailwayDomainEmailForwardingRulesArgs = {
  domain: Scalars['String']['input'];
  workspaceId: Scalars['String']['input'];
};


export type QueryRailwayDomainsArgs = {
  status?: InputMaybe<RailwayDomainStatus>;
  workspaceId: Scalars['String']['input'];
};


export type QueryReferralInfoArgs = {
  workspaceId: Scalars['String']['input'];
};


export type QueryRegionsArgs = {
  projectId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryResourceAccessArgs = {
  explicitResourceOwner: ExplicitOwnerInput;
};


export type QuerySandboxArgs = {
  environmentId: Scalars['String']['input'];
  id: Scalars['String']['input'];
};


export type QuerySandboxCheckpointsArgs = {
  environmentId: Scalars['String']['input'];
};


export type QuerySandboxSessionsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  environmentId: Scalars['String']['input'];
  first?: InputMaybe<Scalars['Int']['input']>;
  id: Scalars['String']['input'];
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type QuerySandboxTemplateBuildArgs = {
  environmentId: Scalars['String']['input'];
  id: Scalars['ID']['input'];
};


export type QuerySandboxesArgs = {
  active?: InputMaybe<Scalars['Boolean']['input']>;
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  environmentId: Scalars['String']['input'];
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryServiceArgs = {
  id: Scalars['String']['input'];
};


export type QueryServiceDomainAvailableArgs = {
  domain: Scalars['String']['input'];
};


export type QueryServiceInstanceArgs = {
  environmentId: Scalars['String']['input'];
  serviceId: Scalars['String']['input'];
};


export type QueryServiceInstanceAutoDeployStatusArgs = {
  environmentId: Scalars['String']['input'];
  projectId: Scalars['String']['input'];
  serviceId: Scalars['String']['input'];
};


export type QueryServiceInstanceIsUpdatableArgs = {
  environmentId: Scalars['String']['input'];
  serviceId: Scalars['String']['input'];
};


export type QueryServiceInstanceLimitOverrideArgs = {
  environmentId: Scalars['String']['input'];
  serviceId: Scalars['String']['input'];
};


export type QueryServiceInstanceLimitsArgs = {
  environmentId: Scalars['String']['input'];
  serviceId: Scalars['String']['input'];
};


export type QuerySessionsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type QuerySignalArgs = {
  name: Scalars['String']['input'];
  owner?: InputMaybe<Scalars['String']['input']>;
};


export type QuerySignalChangesArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  name: Scalars['String']['input'];
  owner?: InputMaybe<Scalars['String']['input']>;
};


export type QuerySignalEvaluateArgs = {
  context: Scalars['JSON']['input'];
  name: Scalars['String']['input'];
  owner?: InputMaybe<Scalars['String']['input']>;
};


export type QuerySignalsArgs = {
  owner?: InputMaybe<Scalars['String']['input']>;
};


export type QuerySshPublicKeysArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  workspaceId?: InputMaybe<Scalars['String']['input']>;
};


export type QuerySshSignupInfoArgs = {
  code: Scalars['String']['input'];
};


export type QueryTcpProxiesArgs = {
  environmentId: Scalars['String']['input'];
  serviceId: Scalars['String']['input'];
};


export type QueryTeamArgs = {
  id: Scalars['String']['input'];
};


export type QueryTeamTemplatesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  teamId: Scalars['String']['input'];
};


export type QueryTemplateArgs = {
  code?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['String']['input']>;
  owner?: InputMaybe<Scalars['String']['input']>;
  repo?: InputMaybe<Scalars['String']['input']>;
};


export type QueryTemplateMetricsArgs = {
  id: Scalars['String']['input'];
};


export type QueryTemplateSearchArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  category?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  query: Scalars['String']['input'];
  verified?: InputMaybe<Scalars['Boolean']['input']>;
};


export type QueryTemplateSourceForProjectArgs = {
  projectId: Scalars['String']['input'];
};


export type QueryTemplatesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  recommended?: InputMaybe<Scalars['Boolean']['input']>;
  verified?: InputMaybe<Scalars['Boolean']['input']>;
};


export type QueryTraceArgs = {
  environmentId: Scalars['String']['input'];
  maxSpans?: InputMaybe<Scalars['Int']['input']>;
  traceId: Scalars['String']['input'];
};


export type QueryTracesArgs = {
  endDate?: InputMaybe<Scalars['String']['input']>;
  environmentId: Scalars['String']['input'];
  filter?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
  serviceId?: InputMaybe<Scalars['String']['input']>;
  startDate?: InputMaybe<Scalars['String']['input']>;
};


export type QueryTracingStatusArgs = {
  environmentId: Scalars['String']['input'];
};


export type QueryTrustedDomainsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  workspaceId: Scalars['String']['input'];
};


export type QueryUsageArgs = {
  endDate?: InputMaybe<Scalars['DateTime']['input']>;
  groupBy?: InputMaybe<Array<MetricTag>>;
  includeDeleted?: InputMaybe<Scalars['Boolean']['input']>;
  measurements: Array<MetricMeasurement>;
  projectId?: InputMaybe<Scalars['String']['input']>;
  startDate?: InputMaybe<Scalars['DateTime']['input']>;
  workspaceId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryUserKickbackEarningsArgs = {
  userId: Scalars['String']['input'];
};


export type QueryUserProfileArgs = {
  username: Scalars['String']['input'];
};


export type QueryUserTemplatesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type QueryValidateServiceEdgeRulesArgs = {
  input: ValidateServiceEdgeRulesInput;
};


export type QueryVariablesArgs = {
  environmentId: Scalars['String']['input'];
  projectId: Scalars['String']['input'];
  serviceId?: InputMaybe<Scalars['String']['input']>;
  unrendered?: InputMaybe<Scalars['Boolean']['input']>;
};


export type QueryVariablesForServiceDeploymentArgs = {
  environmentId: Scalars['String']['input'];
  projectId: Scalars['String']['input'];
  serviceId: Scalars['String']['input'];
};


export type QueryVolumeInstanceArgs = {
  id: Scalars['String']['input'];
};


export type QueryVolumeInstanceBackupListArgs = {
  volumeInstanceId: Scalars['String']['input'];
};


export type QueryVolumeInstanceBackupScheduleListArgs = {
  volumeInstanceId: Scalars['String']['input'];
};


export type QueryVolumeInstancePitrRestoreEstimateArgs = {
  sourceRepoPath?: InputMaybe<Scalars['String']['input']>;
  targetTimestamp: Scalars['DateTime']['input'];
  volumeInstanceId: Scalars['String']['input'];
};


export type QueryWorkflowStatusArgs = {
  workflowId: Scalars['String']['input'];
};


export type QueryWorkspaceArgs = {
  workspaceId: Scalars['String']['input'];
};


export type QueryWorkspaceApiTokensArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  workspaceId: Scalars['String']['input'];
};


export type QueryWorkspaceByCodeArgs = {
  code: Scalars['String']['input'];
};


export type QueryWorkspaceIdentityProvidersArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  workspaceId: Scalars['String']['input'];
};


export type QueryWorkspacePolicyArgs = {
  workspaceId: Scalars['String']['input'];
};


export type QueryWorkspacePolicySelectableDeploySourcesArgs = {
  sourceType: WorkspacePolicyDeploySourceType;
  workspaceId: Scalars['String']['input'];
};


export type QueryWorkspaceTemplatesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  workspaceId: Scalars['String']['input'];
};


export type QueryWorkspaceUsageTotalsArgs = {
  endDate?: InputMaybe<Scalars['DateTime']['input']>;
  includeDeleted?: InputMaybe<Scalars['Boolean']['input']>;
  measurements: Array<MetricMeasurement>;
  startDate?: InputMaybe<Scalars['DateTime']['input']>;
  workspaceId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryXAgentClaimInfoArgs = {
  buildId: Scalars['String']['input'];
};

export type QueryApiTokensConnection = {
  __typename?: 'QueryApiTokensConnection';
  edges: Array<QueryApiTokensConnectionEdge>;
  pageInfo: PageInfo;
};

export type QueryApiTokensConnectionEdge = {
  __typename?: 'QueryApiTokensConnectionEdge';
  cursor: Scalars['String']['output'];
  node: ApiToken;
};

export type QueryAuditLogsConnection = {
  __typename?: 'QueryAuditLogsConnection';
  edges: Array<QueryAuditLogsConnectionEdge>;
  pageInfo: PageInfo;
};

export type QueryAuditLogsConnectionEdge = {
  __typename?: 'QueryAuditLogsConnectionEdge';
  cursor: Scalars['String']['output'];
  node: AuditLog;
};

export type QueryCloudAgentCheckpointsConnection = {
  __typename?: 'QueryCloudAgentCheckpointsConnection';
  edges: Array<QueryCloudAgentCheckpointsConnectionEdge>;
  pageInfo: PageInfo;
};

export type QueryCloudAgentCheckpointsConnectionEdge = {
  __typename?: 'QueryCloudAgentCheckpointsConnectionEdge';
  cursor: Scalars['String']['output'];
  node: CloudAgentCheckpoint;
};

export type QueryCloudAgentConsoleSessionsConnection = {
  __typename?: 'QueryCloudAgentConsoleSessionsConnection';
  edges: Array<QueryCloudAgentConsoleSessionsConnectionEdge>;
  pageInfo: PageInfo;
};

export type QueryCloudAgentConsoleSessionsConnectionEdge = {
  __typename?: 'QueryCloudAgentConsoleSessionsConnectionEdge';
  cursor: Scalars['String']['output'];
  node: SandboxSession;
};

export type QueryDeploymentEventsConnection = {
  __typename?: 'QueryDeploymentEventsConnection';
  edges: Array<QueryDeploymentEventsConnectionEdge>;
  pageInfo: PageInfo;
};

export type QueryDeploymentEventsConnectionEdge = {
  __typename?: 'QueryDeploymentEventsConnectionEdge';
  cursor: Scalars['String']['output'];
  node: DeploymentEvent;
};

export type QueryDeploymentInstanceExecutionsConnection = {
  __typename?: 'QueryDeploymentInstanceExecutionsConnection';
  edges: Array<QueryDeploymentInstanceExecutionsConnectionEdge>;
  pageInfo: PageInfo;
};

export type QueryDeploymentInstanceExecutionsConnectionEdge = {
  __typename?: 'QueryDeploymentInstanceExecutionsConnectionEdge';
  cursor: Scalars['String']['output'];
  node: DeploymentInstanceExecution;
};

export type QueryDeploymentTriggersConnection = {
  __typename?: 'QueryDeploymentTriggersConnection';
  edges: Array<QueryDeploymentTriggersConnectionEdge>;
  pageInfo: PageInfo;
};

export type QueryDeploymentTriggersConnectionEdge = {
  __typename?: 'QueryDeploymentTriggersConnectionEdge';
  cursor: Scalars['String']['output'];
  node: DeploymentTrigger;
};

export type QueryDeploymentsConnection = {
  __typename?: 'QueryDeploymentsConnection';
  edges: Array<QueryDeploymentsConnectionEdge>;
  pageInfo: PageInfo;
};

export type QueryDeploymentsConnectionEdge = {
  __typename?: 'QueryDeploymentsConnectionEdge';
  cursor: Scalars['String']['output'];
  node: Deployment;
};

export type QueryEnvironmentPatchesConnection = {
  __typename?: 'QueryEnvironmentPatchesConnection';
  edges: Array<QueryEnvironmentPatchesConnectionEdge>;
  pageInfo: PageInfo;
};

export type QueryEnvironmentPatchesConnectionEdge = {
  __typename?: 'QueryEnvironmentPatchesConnectionEdge';
  cursor: Scalars['String']['output'];
  node: EnvironmentPatch;
};

export type QueryEnvironmentsConnection = {
  __typename?: 'QueryEnvironmentsConnection';
  edges: Array<QueryEnvironmentsConnectionEdge>;
  pageInfo: PageInfo;
};

export type QueryEnvironmentsConnectionEdge = {
  __typename?: 'QueryEnvironmentsConnectionEdge';
  cursor: Scalars['String']['output'];
  node: Environment;
};

export type QueryEventsConnection = {
  __typename?: 'QueryEventsConnection';
  edges: Array<QueryEventsConnectionEdge>;
  pageInfo: PageInfo;
};

export type QueryEventsConnectionEdge = {
  __typename?: 'QueryEventsConnectionEdge';
  cursor: Scalars['String']['output'];
  node: Event;
};

export type QueryNotificationDeliveriesConnection = {
  __typename?: 'QueryNotificationDeliveriesConnection';
  edges: Array<QueryNotificationDeliveriesConnectionEdge>;
  pageInfo: PageInfo;
};

export type QueryNotificationDeliveriesConnectionEdge = {
  __typename?: 'QueryNotificationDeliveriesConnectionEdge';
  cursor: Scalars['String']['output'];
  node: NotificationDelivery;
};

export type QueryObservabilityDashboardsConnection = {
  __typename?: 'QueryObservabilityDashboardsConnection';
  edges: Array<QueryObservabilityDashboardsConnectionEdge>;
  pageInfo: PageInfo;
};

export type QueryObservabilityDashboardsConnectionEdge = {
  __typename?: 'QueryObservabilityDashboardsConnectionEdge';
  cursor: Scalars['String']['output'];
  node: ObservabilityDashboard;
};

export type QueryPasskeysConnection = {
  __typename?: 'QueryPasskeysConnection';
  edges: Array<QueryPasskeysConnectionEdge>;
  pageInfo: PageInfo;
};

export type QueryPasskeysConnectionEdge = {
  __typename?: 'QueryPasskeysConnectionEdge';
  cursor: Scalars['String']['output'];
  node: Passkey;
};

export type QueryProjectTokensConnection = {
  __typename?: 'QueryProjectTokensConnection';
  edges: Array<QueryProjectTokensConnectionEdge>;
  pageInfo: PageInfo;
};

export type QueryProjectTokensConnectionEdge = {
  __typename?: 'QueryProjectTokensConnectionEdge';
  cursor: Scalars['String']['output'];
  node: ProjectToken;
};

export type QueryProjectsConnection = {
  __typename?: 'QueryProjectsConnection';
  edges: Array<QueryProjectsConnectionEdge>;
  pageInfo: PageInfo;
};

export type QueryProjectsConnectionEdge = {
  __typename?: 'QueryProjectsConnectionEdge';
  cursor: Scalars['String']['output'];
  node: Project;
};

export type QuerySandboxSessionsConnection = {
  __typename?: 'QuerySandboxSessionsConnection';
  edges: Array<QuerySandboxSessionsConnectionEdge>;
  pageInfo: PageInfo;
};

export type QuerySandboxSessionsConnectionEdge = {
  __typename?: 'QuerySandboxSessionsConnectionEdge';
  cursor: Scalars['String']['output'];
  node: SandboxSession;
};

export type QuerySandboxesConnection = {
  __typename?: 'QuerySandboxesConnection';
  edges: Array<QuerySandboxesConnectionEdge>;
  pageInfo: PageInfo;
};

export type QuerySandboxesConnectionEdge = {
  __typename?: 'QuerySandboxesConnectionEdge';
  cursor: Scalars['String']['output'];
  node: Sandbox;
};

export type QuerySessionsConnection = {
  __typename?: 'QuerySessionsConnection';
  edges: Array<QuerySessionsConnectionEdge>;
  pageInfo: PageInfo;
};

export type QuerySessionsConnectionEdge = {
  __typename?: 'QuerySessionsConnectionEdge';
  cursor: Scalars['String']['output'];
  node: Session;
};

export type QuerySshPublicKeysConnection = {
  __typename?: 'QuerySshPublicKeysConnection';
  edges: Array<QuerySshPublicKeysConnectionEdge>;
  pageInfo: PageInfo;
};

export type QuerySshPublicKeysConnectionEdge = {
  __typename?: 'QuerySshPublicKeysConnectionEdge';
  cursor: Scalars['String']['output'];
  node: SshPublicKey;
};

export type QueryTeamTemplatesConnection = {
  __typename?: 'QueryTeamTemplatesConnection';
  edges: Array<QueryTeamTemplatesConnectionEdge>;
  pageInfo: PageInfo;
};

export type QueryTeamTemplatesConnectionEdge = {
  __typename?: 'QueryTeamTemplatesConnectionEdge';
  cursor: Scalars['String']['output'];
  node: Template;
};

export type QueryTemplateSearchConnection = {
  __typename?: 'QueryTemplateSearchConnection';
  edges: Array<QueryTemplateSearchConnectionEdge>;
  pageInfo: PageInfo;
};

export type QueryTemplateSearchConnectionEdge = {
  __typename?: 'QueryTemplateSearchConnectionEdge';
  cursor: Scalars['String']['output'];
  node: TemplateSearchResult;
};

export type QueryTemplatesConnection = {
  __typename?: 'QueryTemplatesConnection';
  edges: Array<QueryTemplatesConnectionEdge>;
  pageInfo: PageInfo;
};

export type QueryTemplatesConnectionEdge = {
  __typename?: 'QueryTemplatesConnectionEdge';
  cursor: Scalars['String']['output'];
  node: Template;
};

export type QueryTrustedDomainsConnection = {
  __typename?: 'QueryTrustedDomainsConnection';
  edges: Array<QueryTrustedDomainsConnectionEdge>;
  pageInfo: PageInfo;
};

export type QueryTrustedDomainsConnectionEdge = {
  __typename?: 'QueryTrustedDomainsConnectionEdge';
  cursor: Scalars['String']['output'];
  node: TrustedDomain;
};

export type QueryUserTemplatesConnection = {
  __typename?: 'QueryUserTemplatesConnection';
  edges: Array<QueryUserTemplatesConnectionEdge>;
  pageInfo: PageInfo;
};

export type QueryUserTemplatesConnectionEdge = {
  __typename?: 'QueryUserTemplatesConnectionEdge';
  cursor: Scalars['String']['output'];
  node: Template;
};

export type QueryWorkspaceApiTokensConnection = {
  __typename?: 'QueryWorkspaceApiTokensConnection';
  edges: Array<QueryWorkspaceApiTokensConnectionEdge>;
  pageInfo: PageInfo;
};

export type QueryWorkspaceApiTokensConnectionEdge = {
  __typename?: 'QueryWorkspaceApiTokensConnectionEdge';
  cursor: Scalars['String']['output'];
  node: ApiToken;
};

export type QueryWorkspaceIdentityProvidersConnection = {
  __typename?: 'QueryWorkspaceIdentityProvidersConnection';
  edges: Array<QueryWorkspaceIdentityProvidersConnectionEdge>;
  pageInfo: PageInfo;
};

export type QueryWorkspaceIdentityProvidersConnectionEdge = {
  __typename?: 'QueryWorkspaceIdentityProvidersConnectionEdge';
  cursor: Scalars['String']['output'];
  node: WorkspaceIdentityProvider;
};

export type QueryWorkspaceTemplatesConnection = {
  __typename?: 'QueryWorkspaceTemplatesConnection';
  edges: Array<QueryWorkspaceTemplatesConnectionEdge>;
  pageInfo: PageInfo;
};

export type QueryWorkspaceTemplatesConnectionEdge = {
  __typename?: 'QueryWorkspaceTemplatesConnectionEdge';
  cursor: Scalars['String']['output'];
  node: Template;
};

/** What `@path` reads on an event source: a JSON object (a log line's members), flat key-value maps (a span's attributes), or nothing */
export type RailqlAttributes =
  | 'MAP'
  | 'NONE'
  | 'OBJECT';

/** Opaque cursors for the next page; null when the page is empty */
export type RailqlCursors = {
  __typename?: 'RailqlCursors';
  newest?: Maybe<Scalars['String']['output']>;
  oldest?: Maybe<Scalars['String']['output']>;
};

/** A problem with a query, positioned in its text. `code` names it, e.g. `E_UNKNOWN_LABEL`; the RailQL errors and limits docs list every code */
export type RailqlDiagnostic = {
  __typename?: 'RailqlDiagnostic';
  code: Scalars['String']['output'];
  /** Structured numbers behind the message, e.g. series counts per label */
  details?: Maybe<Scalars['JSON']['output']>;
  /** Exclusive end offset into the query string, in UTF-16 code units */
  end: Scalars['Int']['output'];
  fix?: Maybe<RailqlFix>;
  message: Scalars['String']['output'];
  /** `error` or `warning` */
  severity: Scalars['String']['output'];
  /** Inclusive start offset into the query string, in UTF-16 code units */
  start: Scalars['Int']['output'];
};

/** An event source a query may read */
export type RailqlEventSource = {
  __typename?: 'RailqlEventSource';
  attributes: RailqlAttributes;
  /** UCUM unit of `rollup count`, e.g. `{requests}` */
  countUnit: Scalars['String']['output'];
  description: Scalars['String']['output'];
  fields: Array<RailqlFieldDefinition>;
  filterOnly: Array<RailqlFilterOnlyDefinition>;
  /** For a derived source, the source its filter matches: a row is in when one of that source's events matches (`traces` filters `spans`) */
  filterSource?: Maybe<Scalars['String']['output']>;
  /** Labels a rollup may group by that have no column of their own */
  foldLabels: Array<Scalars['String']['output']>;
  /** Whether events have a message, which a quoted search matches */
  hasMessage: Scalars['Boolean']['output'];
  labels: Array<RailqlLabelDefinition>;
  retentionDays: Scalars['Int']['output'];
  retired: Array<RailqlRetiredName>;
  source: Scalars['String']['output'];
};

/** A name an event rollup function may take */
export type RailqlFieldDefinition = {
  __typename?: 'RailqlFieldDefinition';
  /** Other spellings a filter accepts for this name; clients never suggest them */
  aliases: Array<Scalars['String']['output']>;
  description: Scalars['String']['output'];
  name: Scalars['String']['output'];
  type: RailqlFieldType;
  /** UCUM unit; `1` for a plain number or text */
  unit: Scalars['String']['output'];
};

/** How a value reads: a number, text, or JSON (a rows column holding an open-set attribute map or a span's events) */
export type RailqlFieldType =
  | 'JSON'
  | 'NUMBER'
  | 'TEXT';

/** A name a filter may use that has no column to group on or aggregate */
export type RailqlFilterOnlyDefinition = {
  __typename?: 'RailqlFilterOnlyDefinition';
  aliases: Array<Scalars['String']['output']>;
  case?: Maybe<RailqlValueCase>;
  name: Scalars['String']['output'];
  /** Why the name has no column to group on */
  reason?: Maybe<Scalars['String']['output']>;
  topLevelOnly: Scalars['Boolean']['output'];
  values?: Maybe<Array<Scalars['String']['output']>>;
};

/** A rewrite of the whole query the client may apply with one click */
export type RailqlFix = {
  __typename?: 'RailqlFix';
  query: Scalars['String']['output'];
  title: Scalars['String']['output'];
};

/** Whether more rows exist past this page on either side */
export type RailqlHasMore = {
  __typename?: 'RailqlHasMore';
  newer: Scalars['Boolean']['output'];
  older: Scalars['Boolean']['output'];
};

/** The histogram companion of a Rows-typed query: counts per bucket over the range for the same filter. An error on any other query */
export type RailqlHistogramInput = {
  /** Labels to count by; defaults to the source's severity or status label (`level`, `http_status_class`, `status`, `direction`) */
  by?: InputMaybe<Array<Scalars['String']['input']>>;
  /** Buckets across the range; the step is max(10 s, range / maxBuckets) on the grid's ladder. Defaults to 50, caps at 1000 */
  maxBuckets?: InputMaybe<Scalars['Int']['input']>;
};

/** The OpenTelemetry instrument kind of a series */
export type RailqlKind =
  | 'Counter'
  | 'Gauge'
  | 'Histogram'
  | 'UpDownCounter';

export type RailqlLabel = {
  __typename?: 'RailqlLabel';
  /** The value as a human name: a `service`, `peer`, `volume`, `project`, `agent` or `automation` id's name, a `user` id's name or email, a `deployment` id's label (its image, CLI message or commit message), a `replica` id's region; null when the value already reads as is */
  display?: Maybe<Scalars['String']['output']>;
  key: Scalars['String']['output'];
  value: Scalars['String']['output'];
};

/** A name a query may group by and filter on */
export type RailqlLabelDefinition = {
  __typename?: 'RailqlLabelDefinition';
  /** Other spellings a filter accepts for this name; clients never suggest them */
  aliases: Array<Scalars['String']['output']>;
  case?: Maybe<RailqlValueCase>;
  description: Scalars['String']['output'];
  /** A per-row identifier (a request, span or trace id): each value names one event, so clients suggest no values for it */
  identifier: Scalars['Boolean']['output'];
  /** Values are Railway ids, which a client resolves to names */
  isId: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
  /** A filter may use this name only as a top-level conjunct, because it narrows the query's scope rather than filtering rows */
  topLevelOnly: Scalars['Boolean']['output'];
  /** Every value of an enumerated name, in its stored spelling; null when the values are open */
  values?: Maybe<Array<Scalars['String']['output']>>;
};

/** A metric a query may read */
export type RailqlMetricDefinition = {
  __typename?: 'RailqlMetricDefinition';
  description: Scalars['String']['output'];
  kind: RailqlKind;
  name: Scalars['String']['output'];
  /** Attribute labels a series may carry */
  pointLabels: Array<Scalars['String']['output']>;
  /** Labels every series of the metric carries */
  resourceLabels: Array<Scalars['String']['output']>;
  /** UCUM unit */
  unit: Scalars['String']['output'];
};

/** How one ranked grouping (`by top 10 service`) chose its groups: exactly, or from a bounded summary of its Source */
export type RailqlRanking = {
  __typename?: 'RailqlRanking';
  /** When not exact, in the unit of the score: no group folded into Other scores more than this above a group kept; null when exact */
  bound?: Maybe<Scalars['Float']['output']>;
  /** Exclusive end offset of the ranked grouping in the query string, in UTF-16 code units */
  end: Scalars['Int']['output'];
  /** Whether the groups kept are certainly the highest scoring ones */
  exact: Scalars['Boolean']['output'];
  /** Inclusive start offset of the ranked grouping in the query string, in UTF-16 code units */
  start: Scalars['Int']['output'];
};

export type RailqlResult = RailqlRowsResult | RailqlScalarResult | RailqlSeriesResult;

export type RailqlResultType =
  | 'ROWS'
  | 'SCALAR'
  | 'SERIES';

/** A name an event source no longer has, with the spellings that replaced it */
export type RailqlRetiredName = {
  __typename?: 'RailqlRetiredName';
  name: Scalars['String']['output'];
  replacedBy: Array<Scalars['String']['output']>;
};

/** One row, its values aligned to the result's columns */
export type RailqlRow = {
  __typename?: 'RailqlRow';
  /** Aligned to `values`: each value as a human name, as a label's `display` reads (a `service` or `peer` id's name, a `deployment` id's label, a `replica` id's region); null when the value already reads as is */
  display: Array<Maybe<Scalars['String']['output']>>;
  /** Aligned to `columns`; null is an absent value. A JSON column's value is an object (attributes) or a list (a span's events) */
  values: Array<Maybe<Scalars['JSON']['output']>>;
};

/** A column of a rows result: its name and how it reads */
export type RailqlRowColumn = {
  __typename?: 'RailqlRowColumn';
  name: Scalars['String']['output'];
  type: RailqlFieldType;
};

/** Paging for a Rows-typed query */
export type RailqlRowsInput = {
  /** A subset of the source's columns; defaults to every column but the JSON ones (`attributes`, a span's `span_attributes`, `resource_attributes` and `events`), which are asked for by name */
  columns?: InputMaybe<Array<Scalars['String']['input']>>;
  /** An opaque cursor from a previous page; absent pages from the end */
  cursor?: InputMaybe<Scalars['String']['input']>;
  /** Rows after the cursor; defaults to 0, caps at 5000 */
  newer?: InputMaybe<Scalars['Int']['input']>;
  /** Rows at or before the cursor; defaults to 100, caps at 5000. 0 does not look, so `hasMore.older` is false */
  older?: InputMaybe<Scalars['Int']['input']>;
};

/** The rows a Rows-typed query produced, newest first, with paging cursors */
export type RailqlRowsResult = {
  __typename?: 'RailqlRowsResult';
  columns: Array<RailqlRowColumn>;
  cursors: RailqlCursors;
  hasMore: RailqlHasMore;
  /** The histogram companion the request asked for: `<source>{<filter>} rollup count by <by>` over the range; null when none was asked for */
  histogram?: Maybe<RailqlSeriesResult>;
  rangeEnd: Scalars['DateTime']['output'];
  rangeStart: Scalars['DateTime']['output'];
  /** Tuples in `columns` order, newest first; ids are ids, named in `display` */
  rows: Array<RailqlRow>;
  warnings: Array<RailqlWarning>;
};

/** A query with no source, e.g. `8 GiB` */
export type RailqlScalarResult = {
  __typename?: 'RailqlScalarResult';
  unit: Scalars['String']['output'];
  value: Scalars['Float']['output'];
};

/** Everything a RailQL query against a scope may reference. Label values and attribute keys are not part of it; they come from their own queries. */
export type RailqlSchema = {
  __typename?: 'RailqlSchema';
  events: Array<RailqlEventSource>;
  /** What each label a metric carries means */
  metricLabels: Array<RailqlLabelDefinition>;
  metrics: Array<RailqlMetricDefinition>;
  /** Changes whenever anything else on this type does, so a client can cache the schema by it */
  version: Scalars['String']['output'];
};

/** One series of a RailQL result */
export type RailqlSeries = {
  __typename?: 'RailqlSeries';
  /** The series' labels; empty when the query collapses to one series */
  labels: Array<RailqlLabel>;
  /** Labels whose value is Other: the series folds together every group a ranked grouping (`by top 10 service`) left out. They are not in `labels`, so an Other series and one that lacks the label are told apart. */
  other: Array<Scalars['String']['output']>;
  /** Aligned to the result's timestamps; null is a gap; a number, or for a Histogram a distribution {type: "exponential", count, sum, min, max, scale, factor, zeroThreshold, zeroCount, positive, negative} (bucket i covers (factor·2^(i/2^scale), factor·2^((i+1)/2^scale)], positive and negative values apart, [index, count] pairs) or {type: "explicit", count, sum, min, max, bounds, counts} (bucket i covers (bounds[i-1], bounds[i]]); sum, min and max are null when unknown */
  values: Array<Maybe<Scalars['JSON']['output']>>;
};

/** The series a RailQL query produced over a shared time grid */
export type RailqlSeriesResult = {
  __typename?: 'RailqlSeriesResult';
  kind: RailqlKind;
  /** Whether a graph that ends at now may stay current by running the same query from the first of its last 5 buckets (`timestamps`) at this `stepSeconds`, and splicing that in. False for a single step, and for a query whose steps depend on the whole range (`cumsum`) or on which series have rows in it. */
  liveTail: Scalars['Boolean']['output'];
  rangeEnd: Scalars['DateTime']['output'];
  /** The range read, after retention: later than the requested start when a source keeps less (see the `W_RANGE_CLAMPED` warning) */
  rangeStart: Scalars['DateTime']['output'];
  /** One per ranked grouping, in the order they appear in the query; empty without one */
  rankings: Array<RailqlRanking>;
  /** Series that differ only in the ranked keys of the query's last ranked grouping come in rank order, Other last */
  series: Array<RailqlSeries>;
  /** The effective step, after the 30 s floor and the point cap; the range itself for `stepSeconds: 0` */
  stepSeconds: Scalars['Int']['output'];
  /** Bucket starts in unix seconds; one, the range's start, for `stepSeconds: 0` */
  timestamps: Array<Scalars['Int']['output']>;
  /** UCUM unit of the values, e.g. "By", "s", "By/s", "%" */
  unit: Scalars['String']['output'];
  warnings: Array<RailqlWarning>;
  windowSeconds?: Maybe<Scalars['Int']['output']>;
};

/** What a query would produce, without running it */
export type RailqlValidation = {
  __typename?: 'RailqlValidation';
  /** The query in canonical form */
  canonical?: Maybe<Scalars['String']['output']>;
  /** Every column a rows query's pages can carry, in order. The JSON ones are left out of a page unless `RailqlRowsInput.columns` names them */
  columns?: Maybe<Array<RailqlRowColumn>>;
  diagnostics: Array<RailqlDiagnostic>;
  /** The labels each series of the result carries */
  keys?: Maybe<Array<Scalars['String']['output']>>;
  kind?: Maybe<RailqlKind>;
  resultType?: Maybe<RailqlResultType>;
  /** The event source a rows query reads */
  source?: Maybe<Scalars['String']['output']>;
  unit?: Maybe<Scalars['String']['output']>;
  valid: Scalars['Boolean']['output'];
  windowSeconds?: Maybe<Scalars['Int']['output']>;
};

/** The case a name's values are stored in; a filter value is normalised to it */
export type RailqlValueCase =
  | 'LOWER'
  | 'UPPER';

export type RailqlWarning = {
  __typename?: 'RailqlWarning';
  code: Scalars['String']['output'];
  /** Structured facts behind the message; for `W_RANGE_CLAMPED`, the `source`, the `reason` (`plan`, `stored`, `visibility`, or `unavailable` when the plan's retention couldn't be loaded), the `days` kept and the instant read `from` */
  details?: Maybe<Scalars['JSON']['output']>;
  message: Scalars['String']['output'];
};

export type RailwayDomain = {
  __typename?: 'RailwayDomain';
  autoRenewEnabled: Scalars['Boolean']['output'];
  connectedServiceInstances: Array<ConnectedServiceInstance>;
  createdAt: Scalars['DateTime']['output'];
  domain: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  /** Authoritative nameservers currently delegated for this domain at the registrar. */
  nameservers: RailwayDomainNameservers;
  nextBillingDate?: Maybe<Scalars['DateTime']['output']>;
  purchasePrice: Scalars['Int']['output'];
  registrationYears: Scalars['Int']['output'];
  renewalPrice: Scalars['Int']['output'];
  status: RailwayDomainStatus;
  workspaceId: Scalars['String']['output'];
  workspaceName?: Maybe<Scalars['String']['output']>;
};

export type RailwayDomainDnsRecord = {
  __typename?: 'RailwayDomainDnsRecord';
  answer: Scalars['String']['output'];
  domainName: Scalars['String']['output'];
  fqdn: Scalars['String']['output'];
  host: Scalars['String']['output'];
  id: Scalars['Int']['output'];
  priority?: Maybe<Scalars['Int']['output']>;
  ttl: Scalars['Int']['output'];
  type: RailwayDomainDnsRecordType;
};

export type RailwayDomainDnsRecordCreateInput = {
  answer: Scalars['String']['input'];
  domain: Scalars['String']['input'];
  host: Scalars['String']['input'];
  priority?: InputMaybe<Scalars['Int']['input']>;
  ttl?: InputMaybe<Scalars['Int']['input']>;
  type: RailwayDomainDnsRecordType;
  workspaceId: Scalars['String']['input'];
};

export type RailwayDomainDnsRecordDeleteInput = {
  domain: Scalars['String']['input'];
  recordId: Scalars['Int']['input'];
  /** Confirms that deleting a mail exchange may also remove every forwarding address and its sibling exchanges. */
  removeEmailForwarding?: InputMaybe<Scalars['Boolean']['input']>;
  workspaceId: Scalars['String']['input'];
};

export type RailwayDomainDnsRecordType =
  | 'A'
  | 'AAAA'
  | 'ANAME'
  | 'CNAME'
  | 'MX'
  | 'NS'
  | 'SRV'
  | 'TXT';

export type RailwayDomainDnsRecordUpdateInput = {
  answer: Scalars['String']['input'];
  domain: Scalars['String']['input'];
  host: Scalars['String']['input'];
  priority?: InputMaybe<Scalars['Int']['input']>;
  recordId: Scalars['Int']['input'];
  ttl?: InputMaybe<Scalars['Int']['input']>;
  type: RailwayDomainDnsRecordType;
  workspaceId: Scalars['String']['input'];
};

export type RailwayDomainEmailForwardingEligibility =
  | 'DELEGATED'
  | 'ELIGIBLE'
  | 'EXTERNAL_MAIL'
  | 'UNKNOWN';

export type RailwayDomainEmailForwardingLimits = {
  __typename?: 'RailwayDomainEmailForwardingLimits';
  maxAliases: Scalars['Int']['output'];
};

export type RailwayDomainEmailForwardingRemoveAllInput = {
  domain: Scalars['String']['input'];
  workspaceId: Scalars['String']['input'];
};

export type RailwayDomainEmailForwardingRule = {
  __typename?: 'RailwayDomainEmailForwardingRule';
  /** Local part of the forwarded address, without the domain. */
  alias: Scalars['String']['output'];
  /** The external inbox mail for this alias is delivered to. */
  destination: Scalars['String']['output'];
};

export type RailwayDomainEmailForwardingRuleCreateInput = {
  alias: Scalars['String']['input'];
  destination: Scalars['String']['input'];
  domain: Scalars['String']['input'];
  workspaceId: Scalars['String']['input'];
};

export type RailwayDomainEmailForwardingRuleDeleteInput = {
  alias: Scalars['String']['input'];
  domain: Scalars['String']['input'];
  workspaceId: Scalars['String']['input'];
};

export type RailwayDomainEmailForwardingRuleTestInput = {
  alias: Scalars['String']['input'];
  domain: Scalars['String']['input'];
  workspaceId: Scalars['String']['input'];
};

export type RailwayDomainEmailForwardingRuleUpdateInput = {
  alias: Scalars['String']['input'];
  destination: Scalars['String']['input'];
  domain: Scalars['String']['input'];
  workspaceId: Scalars['String']['input'];
};

/** What removing forwarding took out of the zone. */
export type RailwayDomainEmailForwardingTeardown = {
  __typename?: 'RailwayDomainEmailForwardingTeardown';
  addressesRemoved: Scalars['Int']['output'];
  mailRecordsRemoved: Scalars['Int']['output'];
};

export type RailwayDomainNameservers = {
  __typename?: 'RailwayDomainNameservers';
  /** True when the domain is delegated to Name.com's nameservers (Railway-managed DNS). */
  isDefault: Scalars['Boolean']['output'];
  nameservers: Array<Scalars['String']['output']>;
};

export type RailwayDomainNameserversSetInput = {
  id: Scalars['String']['input'];
  /** Hostnames of the nameservers to delegate to (2-13). Pass an empty list to reset to Name.com's account-level defaults for this domain. */
  nameservers: Array<Scalars['String']['input']>;
};

export type RailwayDomainStatus =
  | 'ACTIVE'
  | 'EXPIRED'
  | 'PURCHASING'
  | 'REFUNDED';

export type RailwayDomainUpdateInput = {
  autoRenewEnabled?: InputMaybe<Scalars['Boolean']['input']>;
  id: Scalars['String']['input'];
};

export type RecoveryCodeValidateInput = {
  code: Scalars['String']['input'];
  twoFactorLinkingKey?: InputMaybe<Scalars['String']['input']>;
};

export type RecoveryCodes = {
  __typename?: 'RecoveryCodes';
  recoveryCodes: Array<Scalars['String']['output']>;
};

export type ReferralInfo = Node & {
  __typename?: 'ReferralInfo';
  code: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  referralStats: ReferralStats;
  status: Scalars['String']['output'];
};

export type ReferralInfoUpdateInput = {
  code: Scalars['String']['input'];
  workspaceId: Scalars['String']['input'];
};

export type ReferralStats = {
  __typename?: 'ReferralStats';
  credited: Scalars['Int']['output'];
  pending: Scalars['Int']['output'];
};

export type ReferralStatus =
  | 'REFEREE_CREDITED'
  | 'REFERRER_CREDITED'
  | 'REGISTERED';

export type ReferralUser = {
  __typename?: 'ReferralUser';
  code: Scalars['String']['output'];
  id: Scalars['String']['output'];
  status: ReferralStatus;
};

export type Region = {
  __typename?: 'Region';
  /** Region country */
  country: Scalars['String']['output'];
  deploymentConstraints?: Maybe<RegionDeploymentConstraints>;
  /** Region ID (airport code) */
  id?: Maybe<Scalars['String']['output']>;
  location: Scalars['String']['output'];
  name: Scalars['String']['output'];
  region?: Maybe<Scalars['String']['output']>;
  workspaceId?: Maybe<Scalars['String']['output']>;
};

export type RegionDeploymentConstraints = {
  __typename?: 'RegionDeploymentConstraints';
  /** Deprecation information for the region */
  deprecationInfo?: Maybe<RegionDeprecationInfo>;
};

export type RegionDeprecationInfo = {
  __typename?: 'RegionDeprecationInfo';
  /** Specifies if the region is deprecated */
  isDeprecated: Scalars['Boolean']['output'];
  /** Replacement region for the deprecated region */
  replacementRegion: Scalars['String']['output'];
};

export type RegistrationStatus =
  | 'ONBOARDED'
  | 'REGISTERED'
  | 'WAITLISTED';

/** Private Docker registry credentials. Only available for Pro plan deployments. */
export type RegistryCredentialsInput = {
  password: Scalars['String']['input'];
  username: Scalars['String']['input'];
};

export type ReplicateVolumeInstanceSnapshotStatus =
  | 'COMPLETED'
  | 'FAILED'
  | 'INITIATED'
  | 'TRANSFERRING'
  | 'UNRECOGNIZED';

/** The status of a volume instance replication */
export type ReplicateVolumeInstanceStatus =
  | 'COMPLETED'
  | 'ERROR'
  | 'QUEUED'
  | 'TRANSFERRING_OFFLINE'
  | 'TRANSFERRING_ONLINE';

/** The repo config file as of the most recent deployment that read it. */
export type ResolvedFileConfig = {
  __typename?: 'ResolvedFileConfig';
  /** Commit the config was read from. */
  commitHash?: Maybe<Scalars['String']['output']>;
  /** Path of the config file that was read, or null when the repo has none. */
  configFile?: Maybe<Scalars['String']['output']>;
  /** Deployment this config was read from. */
  deploymentId: Scalars['String']['output'];
  /** Manifest parsed from the config file. Empty means the repo has no config file. */
  fileManifest: Scalars['JSON']['output'];
  /** Manifest property path to its location within the config file. */
  propertyFileMapping: Scalars['JSON']['output'];
  repo?: Maybe<Scalars['String']['output']>;
  /** When that deployment was created. Surface this when it is older than the latest deployment, so a stale config is not presented as current. */
  resolvedAt: Scalars['DateTime']['output'];
};

export type ResourceAccess = {
  __typename?: 'ResourceAccess';
  deployment: AccessRule;
  project: AccessRule;
};

export type ResourceOwnerType =
  | 'WORKSPACE';

export type RestartPolicyType =
  | 'ALWAYS'
  | 'NEVER'
  | 'ON_FAILURE';

export type SshSignupClaimableWorkspace = {
  __typename?: 'SSHSignupClaimableWorkspace';
  id: Scalars['String']['output'];
  name: Scalars['String']['output'];
};

export type SshSignupInfo = {
  __typename?: 'SSHSignupInfo';
  claimableWorkspaces: Array<SshSignupClaimableWorkspace>;
  fingerprint: Scalars['String']['output'];
  origin: SshSignupOrigin;
  trial?: Maybe<SshSignupTrial>;
};

/** Where the terminal that started an SSH signup connected from. */
export type SshSignupOrigin = {
  __typename?: 'SSHSignupOrigin';
  ip?: Maybe<Scalars['String']['output']>;
  requestedAt: Scalars['DateTime']['output'];
  /** Whether this request comes from the same IP as the terminal. False when the terminal's IP is unknown. */
  sameNetwork: Scalars['Boolean']['output'];
};

/** The anonymous trial box the offered SSH key currently owns; approving the signup claims it. */
export type SshSignupTrial = {
  __typename?: 'SSHSignupTrial';
  buildExpiresAt?: Maybe<Scalars['DateTime']['output']>;
  cloudAgentId?: Maybe<Scalars['String']['output']>;
  projectId: Scalars['String']['output'];
  projectName: Scalars['String']['output'];
};

export type Sandbox = {
  __typename?: 'Sandbox';
  createdAt: Scalars['DateTime']['output'];
  /** Minutes of inactivity before the sandbox is destroyed. 0 means it never idles out; null means unknown, including for a destroyed sandbox. */
  destroyAfterIdleMinutes?: Maybe<Scalars['Int']['output']>;
  /** Railway-provided public HTTP domains whose routes have been published. */
  domains: Array<SandboxDomain>;
  environmentId: Scalars['String']['output'];
  /** Why the sandbox failed. Null unless it failed; an image pull failure stays reported after the sandbox is destroyed. */
  failureReason?: Maybe<SandboxFailureReason>;
  id: Scalars['ID']['output'];
  /**
   * Minutes of inactivity before the sandbox is destroyed. 0 means it never idles out; null means unknown, including for a destroyed sandbox.
   * @deprecated Use destroyAfterIdleMinutes.
   */
  idleTimeoutMinutes?: Maybe<Scalars['Int']['output']>;
  /** The external registry image the sandbox booted from, as given at create (lowercased). Forks and checkpoint restores of it report null. Null for any other boot source. */
  image?: Maybe<Scalars['String']['output']>;
  /** Unique among the environment's live sandboxes. Null when unnamed. */
  name?: Maybe<Scalars['String']['output']>;
  networkIsolation: SandboxNetworkIsolation;
  /** Hostname on the environment's private network, e.g. <name>.railway.internal, reachable on any port from services in that environment. Null when the VM is isolated or its private endpoint isn't registered yet. */
  privateDomain?: Maybe<Scalars['String']['output']>;
  region: Scalars['String']['output'];
  /** Minutes of inactivity before the sandbox sleeps, or null if it never sleeps. */
  sleepAfterIdleMinutes?: Maybe<Scalars['Int']['output']>;
  /** Whether the sandbox is asleep. A sleeping sandbox keeps status RUNNING and wakes on its next exec, SSH session or HTTP request. */
  sleeping: Scalars['Boolean']['output'];
  status: SandboxStatus;
};

/** A bootable snapshot of a sandbox's disk, scoped to an environment. Built from a template recipe or captured from a running sandbox. */
export type SandboxCheckpoint = {
  __typename?: 'SandboxCheckpoint';
  createdAt: Scalars['DateTime']['output'];
  environmentId: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  /** The checkpoint's identity within the environment (same as id): a recipe content hash for a built template, or the user-given name for one captured from a sandbox. */
  key: Scalars['String']['output'];
};

export type SandboxCreateInput = {
  /** Minutes of inactivity before the sandbox is destroyed. Any value <= 0 means never idle out (plan-gated). Defaults to the plan's default idle timeout. */
  destroyAfterIdleMinutes?: InputMaybe<Scalars['Int']['input']>;
  environmentId: Scalars['String']['input'];
  /**
   * Minutes of inactivity before the sandbox is destroyed. Any value <= 0 means never idle out (plan-gated). Defaults to the plan's default idle timeout.
   * @deprecated Use destroyAfterIdleMinutes.
   */
  idleTimeoutMinutes?: InputMaybe<Scalars['Int']['input']>;
  /** Boot from an image in an external registry (e.g. python:3.12-slim). Mutually exclusive with template and sourceSandboxId. */
  image?: InputMaybe<Scalars['String']['input']>;
  /** The sandbox's name: 1 to 63 letters, digits, dots, dashes or underscores, starting with a letter or digit. Unique among the environment's live sandboxes; a taken name is refused. */
  name?: InputMaybe<Scalars['String']['input']>;
  /** Network access for the sandbox. Defaults to ISOLATED (no private network access). Public domains require PRIVATE to be selected explicitly. */
  networkIsolation?: InputMaybe<SandboxNetworkIsolation>;
  /** Railway-provided HTTP domains to publish, one per unique prefix and port. Supports up to 10 and requires explicitly selecting PRIVATE networking. Domain prefixes are generated when omitted. */
  publicDomains?: InputMaybe<Array<SandboxDomainInput>>;
  /** Region to place the sandbox in (e.g. us-west2, us-east4-eqdc4a). Defaults to the workspace's preferred region when it can host sandboxes, else the platform default region. */
  region?: InputMaybe<Scalars['String']['input']>;
  /** Credentials to pull a private image. Only valid with image. */
  registryCredentials?: InputMaybe<RegistryCredentialsInput>;
  /** Creation-time CPU and memory, including for forks and checkpoint restores. Each omitted or null field uses the workspace's sandbox default; explicit values must not exceed its independent VM maximum. */
  resources?: InputMaybe<SandboxResourcesInput>;
  /** Minutes of inactivity before the sandbox sleeps until its next exec, SSH session or HTTP request. Must be less than destroyAfterIdleMinutes; omit to never sleep. */
  sleepAfterIdleMinutes?: InputMaybe<Scalars['Int']['input']>;
  /** Fork an existing running sandbox in this environment. Mutually exclusive with template and image. */
  sourceSandboxId?: InputMaybe<Scalars['String']['input']>;
  template?: InputMaybe<SandboxTemplateInput>;
  /** Environment variables baked into the sandbox, available to every command. Values may contain Railway variable references (e.g. ${{shared.FOO}}, ${{ServiceName.BAR}}), resolved at create time. */
  variables?: InputMaybe<Scalars['EnvironmentVariables']['input']>;
};

/** One public domain on a sandbox. */
export type SandboxDomain = {
  __typename?: 'SandboxDomain';
  /** Resolved FQDN. */
  domain: Scalars['String']['output'];
  /** Target port on the sandbox this domain routes to. */
  port: Scalars['Int']['output'];
  /** Label prefix requested when the sandbox was created. */
  prefix: Scalars['String']['output'];
};

export type SandboxDomainInput = {
  /** Target port on the sandbox, from 1 through 65535. */
  port: Scalars['Int']['input'];
  /** Optional DNS label prefix for the generated domain. When omitted, a prefix is generated from the project name. Custom prefixes must be lowercase alphanumeric with optional interior hyphens, up to 46 characters. */
  prefix?: InputMaybe<Scalars['String']['input']>;
};

export type SandboxExecResult = {
  __typename?: 'SandboxExecResult';
  exitCode: Scalars['Int']['output'];
  stderr: Scalars['String']['output'];
  stdout: Scalars['String']['output'];
  timedOut: Scalars['Boolean']['output'];
  truncated: Scalars['Boolean']['output'];
};

/** Why a sandbox failed. */
export type SandboxFailureReason =
  /** The image could not be unpacked. */
  | 'IMAGE_BAD_IMAGE'
  /** The credentials cannot pull this image. */
  | 'IMAGE_FORBIDDEN'
  /** The image reference is invalid. */
  | 'IMAGE_INVALID'
  /** The image or tag does not exist. */
  | 'IMAGE_NOT_FOUND'
  /** The image is larger than allowed. */
  | 'IMAGE_TOO_LARGE'
  /** The registry needs credentials, or rejected the ones given. */
  | 'IMAGE_UNAUTHORIZED'
  /** The image is in a format or for a platform sandboxes cannot run. */
  | 'IMAGE_UNSUPPORTED'
  /** Any other failure. */
  | 'UNKNOWN';

export type SandboxForkInput = {
  /** How many copies, 1 to 10. Defaults to 1. Refused when the plan's running sandboxes have no room for them all. */
  count?: InputMaybe<Scalars['Int']['input']>;
  environmentId: Scalars['String']['input'];
  /** Retrying with the same key returns the same sandboxes and never forks again. The same key with a different request is refused with IDEMPOTENCY_CONFLICT. Kept for 24 hours. */
  idempotencyKey?: InputMaybe<Scalars['String']['input']>;
  /** Minutes of inactivity before each copy is destroyed. Any value <= 0 means never idle out (plan-gated). Defaults to the plan's default idle timeout. */
  idleTimeoutMinutes?: InputMaybe<Scalars['Int']['input']>;
  /** One copy is named this; several are named <name>-1 to <name>-<count>. 1 to 63 letters, digits, dots, dashes or underscores, starting with a letter or digit, derived names included. Defaults to <source name or short id>-fork-<n>, free in the environment. A taken or invalid name refuses the whole call before anything is copied. */
  name?: InputMaybe<Scalars['String']['input']>;
  /** CPU and memory for every copy. Each omitted or null field uses the workspace's sandbox default. */
  resources?: InputMaybe<SandboxResourcesInput>;
  /** The running sandbox to fork, in this environment. */
  sandboxId: Scalars['String']['input'];
};

/** Controls a sandbox's access to the environment's private network. */
export type SandboxNetworkIsolation =
  /** Peer-isolated with public NAT egress only; no access to the environment's private network. Default. */
  | 'ISOLATED'
  /** Joins the environment's private network. */
  | 'PRIVATE';

export type SandboxResourcesInput = {
  /** Positive vCPU for the new sandbox; fractional values are supported. Omitted or null uses the workspace's sandbox default. Must not exceed its VM maximum. */
  cpu?: InputMaybe<Scalars['Float']['input']>;
  /** Memory in decimal GB (1 GB = 1,000,000,000 bytes), rounded to whole bytes. Must be at least 1 byte and at most the workspace's VM maximum. Omitted or null uses its sandbox default. */
  memoryGB?: InputMaybe<Scalars['Float']['input']>;
};

/** A resumable session inside a sandbox: an interactive shell or a one-off exec command. */
export type SandboxSession = {
  __typename?: 'SandboxSession';
  /** Whether a client is currently connected. */
  attached: Scalars['Boolean']['output'];
  /** The command being run; empty for an interactive shell. */
  command: Scalars['String']['output'];
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  /** For an interactive shell, whether a foreground program currently holds the terminal. Null otherwise, or when the runtime can't report it. */
  foregroundActive?: Maybe<Scalars['Boolean']['output']>;
  kind: SandboxSessionKind;
  /** Stable session name; reconnect/attach by this. */
  name: Scalars['String']['output'];
  runState: SandboxSessionRunState;
};

/** Whether a session is an interactive shell or a one-off exec command. */
export type SandboxSessionKind =
  | 'EXEC'
  | 'SHELL';

/** A session's process lifecycle. */
export type SandboxSessionRunState = {
  __typename?: 'SandboxSessionRunState';
  /** Process exit code; only meaningful once running is false. */
  exitCode: Scalars['Int']['output'];
  /** When the process exited; null while running. */
  exitedAt?: Maybe<Scalars['DateTime']['output']>;
  /** Whether the process is still alive. */
  running: Scalars['Boolean']['output'];
};

export type SandboxStatus =
  | 'CREATING'
  | 'DESTROYED'
  | 'DESTROYING'
  | 'FAILED'
  | 'RUNNING';

/** The state of a template build, derived from its workflow and the existence of its checkpoint. READY means the checkpoint exists and can be booted. */
export type SandboxTemplateBuild = {
  __typename?: 'SandboxTemplateBuild';
  environmentId: Scalars['String']['output'];
  /** The template's resolved-content hash. */
  id: Scalars['ID']['output'];
  status: SandboxTemplateBuildStatus;
};

export type SandboxTemplateBuildStatus =
  | 'BUILDING'
  | 'FAILED'
  | 'PENDING'
  | 'READY';

export type SandboxTemplateInput = {
  /** Build a template by running these shell instructions on the base image. Mutually exclusive with name. */
  instructions?: InputMaybe<Array<Scalars['String']['input']>>;
  /** Boot from a saved checkpoint with this name (one captured from a sandbox). Mutually exclusive with instructions. */
  name?: InputMaybe<Scalars['String']['input']>;
  /** Placement region for the build sandbox. The resulting checkpoint lives in this region, and sandboxes created from the template boot there. Defaults to the workspace's preferred region when it can host sandboxes, else the platform default; only the cold build consults it (a built template's own region wins). */
  region?: InputMaybe<Scalars['String']['input']>;
  /** Environment variables available to the template's build instructions. Values may contain Railway variable references (e.g. ${{shared.FOO}}, ${{ServiceName.BAR}}), resolved at build time. */
  variables?: InputMaybe<Scalars['EnvironmentVariables']['input']>;
};

export type Service = Node & {
  __typename?: 'Service';
  /** @deprecated Set per service instance: read ServiceInstance.autoInstrumentationEnabled. Reports the production environment's instance. */
  autoInstrumentationEnabled: Scalars['Boolean']['output'];
  createdAt: Scalars['DateTime']['output'];
  deletedAt?: Maybe<Scalars['DateTime']['output']>;
  /** @deprecated Use environment.deployments for properly scoped access control */
  deployments: ServiceDeploymentsConnection;
  featureFlags: Array<ActiveServiceFeatureFlag>;
  groupId?: Maybe<Scalars['String']['output']>;
  /** Whether this service has hidden registry credentials from a template. When true, the credentials are stored in the template and used during deployment. */
  hasHiddenRegistryCredentialsFromTemplate: Scalars['Boolean']['output'];
  icon?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  /** Whether this service has an active restriction that limits its capabilities. */
  isRestricted: Scalars['Boolean']['output'];
  /** Null for an ordinary service. */
  kind?: Maybe<ServiceKind>;
  /** Whether liveness checks run for this service: it has the LIVENESS_CHECKS flag or the LIVENESS_DEFAULT_ON rollout covers it. */
  livenessEnabled: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
  /** The takedown notice blocking deployment, readable by workspace members and staff. Public-project visibility does not grant notice access. */
  pendingTakedownAcknowledgment?: Maybe<ServiceTakedownAcknowledgment>;
  project: Project;
  projectId: Scalars['String']['output'];
  repoTriggers: ServiceRepoTriggersConnection;
  /** @deprecated Use environment.serviceInstances for properly scoped access control */
  serviceInstances: ServiceServiceInstancesConnection;
  /** Every takedown requirement this service has had, newest first, outstanding or cleared. Retained after the service deploys again so the history survives the redeploy it permitted. */
  takedownAcknowledgments: Array<ServiceTakedownAcknowledgment>;
  templateId?: Maybe<Scalars['String']['output']>;
  templateServiceId?: Maybe<Scalars['String']['output']>;
  templateThreadSlug?: Maybe<Scalars['String']['output']>;
  /** @deprecated Tracing is set per service instance: read ServiceInstance.tracingEnabled. Reports the production environment's instance. */
  tracingEnabled?: Maybe<Scalars['Boolean']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};


export type ServiceDeploymentsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type ServiceRepoTriggersArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type ServiceServiceInstancesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};

export type ServiceBackupInfo = {
  __typename?: 'ServiceBackupInfo';
  /** List of enabled backup schedule kinds (DAILY, WEEKLY, MONTHLY) */
  schedules: Array<VolumeInstanceBackupScheduleKind>;
  serviceId: Scalars['String']['output'];
  serviceName: Scalars['String']['output'];
};

export type ServiceConnectInput = {
  /** The branch to connect to. e.g. 'main' */
  branch?: InputMaybe<Scalars['String']['input']>;
  /** Name of the Dockerhub or GHCR image to connect this service to. */
  image?: InputMaybe<Scalars['String']['input']>;
  /** The full name of the repo to connect to. e.g. 'railwayapp/starters' */
  repo?: InputMaybe<Scalars['String']['input']>;
};

export type ServiceCreateInput = {
  branch?: InputMaybe<Scalars['String']['input']>;
  /** Environment ID. If the specified environment is a fork, the service will only be created in it. Otherwise it will created in all environments that are not forks of other environments */
  environmentId?: InputMaybe<Scalars['String']['input']>;
  icon?: InputMaybe<Scalars['String']['input']>;
  /** Creates a Website when WEBSITE. Null for an ordinary service. */
  kind?: InputMaybe<ServiceKind>;
  name?: InputMaybe<Scalars['String']['input']>;
  projectId: Scalars['String']['input'];
  registryCredentials?: InputMaybe<RegistryCredentialsInput>;
  source?: InputMaybe<ServiceSourceInput>;
  /** Template ID. Required when templateServiceId is provided. */
  templateId?: InputMaybe<Scalars['String']['input']>;
  /** Template service ID within the template's serializedConfig. Required when templateId is provided. */
  templateServiceId?: InputMaybe<Scalars['String']['input']>;
  variables?: InputMaybe<Scalars['EnvironmentVariables']['input']>;
};

export type ServiceDeploymentsConnection = {
  __typename?: 'ServiceDeploymentsConnection';
  edges: Array<ServiceDeploymentsConnectionEdge>;
  pageInfo: PageInfo;
};

export type ServiceDeploymentsConnectionEdge = {
  __typename?: 'ServiceDeploymentsConnectionEdge';
  cursor: Scalars['String']['output'];
  node: Deployment;
};

export type ServiceDomain = Domain & {
  __typename?: 'ServiceDomain';
  /** @deprecated Removed; always null. */
  cdnMode?: Maybe<Scalars['String']['output']>;
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  deletedAt?: Maybe<Scalars['DateTime']['output']>;
  domain: Scalars['String']['output'];
  edgeId?: Maybe<Scalars['String']['output']>;
  environmentId: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  newDomainName?: Maybe<Scalars['String']['output']>;
  newHostLabel?: Maybe<Scalars['String']['output']>;
  projectId?: Maybe<Scalars['String']['output']>;
  serviceId: Scalars['String']['output'];
  suffix?: Maybe<Scalars['String']['output']>;
  syncStatus: ServiceDomainSyncStatus;
  targetPort?: Maybe<Scalars['Int']['output']>;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type ServiceDomainCreateInput = {
  environmentId: Scalars['String']['input'];
  serviceId: Scalars['String']['input'];
  targetPort?: InputMaybe<Scalars['Int']['input']>;
};

export type ServiceDomainSyncStatus =
  | 'ACTIVE'
  | 'CREATING'
  | 'DELETED'
  | 'DELETING'
  | 'UNSPECIFIED'
  | 'UPDATING';

export type ServiceDomainUpdateInput = {
  domain: Scalars['String']['input'];
  environmentId: Scalars['String']['input'];
  serviceDomainId: Scalars['String']['input'];
  serviceId: Scalars['String']['input'];
  targetPort?: InputMaybe<Scalars['Int']['input']>;
};

export type ServiceFeatureFlagToggleInput = {
  flag: ActiveServiceFeatureFlag;
  serviceId: Scalars['String']['input'];
};

export type ServiceInstance = Node & {
  __typename?: 'ServiceInstance';
  /** All currently active (deployed and running) deployments for this service instance */
  activeDeployments: Array<Deployment>;
  /** Instrument the service's processes with eBPF (OBI) for supported runtimes, no code changes. Only active while tracingEnabled is true. */
  autoInstrumentationEnabled: Scalars['Boolean']['output'];
  buildCommand?: Maybe<Scalars['String']['output']>;
  builder: Builder;
  /** This service's own Railway Authentication setting. Null means no setting of its own: it follows the environment's default (see clearanceEffective). */
  clearance?: Maybe<Scalars['Boolean']['output']>;
  /** Whether Railway Authentication protects this service's HTTP domains: its own setting, else its environment's default. */
  clearanceEffective: Scalars['Boolean']['output'];
  createdAt: Scalars['DateTime']['output'];
  cronSchedule?: Maybe<Scalars['String']['output']>;
  deletedAt?: Maybe<Scalars['DateTime']['output']>;
  dockerfilePath?: Maybe<Scalars['String']['output']>;
  domains: AllDomains;
  drainingSeconds?: Maybe<Scalars['Int']['output']>;
  edgeConfig?: Maybe<EdgeConfig>;
  environmentId: Scalars['String']['output'];
  /** Whether any deployment was ever created for this service instance, including deployments that have since been removed. Distinguishes a service that was torn down (all deployments removed) from one that has never deployed — latestDeployment and activeDeployments are null/empty for both. */
  hasEverDeployed: Scalars['Boolean']['output'];
  healthcheckCommand?: Maybe<Scalars['String']['output']>;
  healthcheckPath?: Maybe<Scalars['String']['output']>;
  /** Port for TCP healthchecks; null probes the service port. */
  healthcheckPort?: Maybe<Scalars['Int']['output']>;
  healthcheckTimeout?: Maybe<Scalars['Int']['output']>;
  healthcheckType?: Maybe<HealthcheckType>;
  hideUnhealthyReplicas: Scalars['Boolean']['output'];
  id: Scalars['ID']['output'];
  ipv6EgressEnabled?: Maybe<Scalars['Boolean']['output']>;
  isUpdatable: Scalars['Boolean']['output'];
  /** The most recent deployment for this service instance */
  latestDeployment?: Maybe<Deployment>;
  nextCronRunAt?: Maybe<Scalars['DateTime']['output']>;
  nixpacksPlan?: Maybe<Scalars['JSON']['output']>;
  numReplicas?: Maybe<Scalars['Int']['output']>;
  overlapSeconds?: Maybe<Scalars['Int']['output']>;
  preDeployCommand?: Maybe<Scalars['JSON']['output']>;
  preDeployTimeoutSeconds?: Maybe<Scalars['Int']['output']>;
  railpackInfo?: Maybe<Scalars['RailpackInfo']['output']>;
  railwayConfigFile?: Maybe<Scalars['String']['output']>;
  region?: Maybe<Scalars['String']['output']>;
  /** Config read from the repo's config file, taken from the most recent deployment that actually read it. Null when no deployment has resolved a config file yet. An empty `fileManifest` is a real answer and means the repo has no config file — do not read this off the latest deployment instead, since a deployment whose snapshot never completed carries no file config at all and is not the same as a repo without one. */
  resolvedFileConfig?: Maybe<ResolvedFileConfig>;
  restartPolicyMaxRetries: Scalars['Int']['output'];
  restartPolicyType: RestartPolicyType;
  rootDirectory?: Maybe<Scalars['String']['output']>;
  service: Service;
  serviceId: Scalars['String']['output'];
  serviceName: Scalars['String']['output'];
  sleepApplication?: Maybe<Scalars['Boolean']['output']>;
  source?: Maybe<ServiceSource>;
  startCommand?: Maybe<Scalars['String']['output']>;
  /** Trace requests to the service in this environment: the edge records a span per client-facing request to its domains and the next deploy provides the OpenTelemetry exporter variables. */
  tracingEnabled: Scalars['Boolean']['output'];
  updatedAt: Scalars['DateTime']['output'];
  upstreamUrl?: Maybe<Scalars['String']['output']>;
  /** Whether this instance still uses Config as Code: it has a config file path, or a deploy has read a repo config file. Setting railwayConfigFile to an empty string ends it. */
  usesConfigAsCode: Scalars['Boolean']['output'];
  /** For a cron service run by a VM deployment: how many seconds after each scheduled time its runs start, the same on every run. Null otherwise. */
  vmCronPhaseSeconds?: Maybe<Scalars['Int']['output']>;
  watchPatterns: Array<Scalars['String']['output']>;
};

export type ServiceInstanceAutoDeployStatus = {
  __typename?: 'ServiceInstanceAutoDeployStatus';
  canEnable: Scalars['Boolean']['output'];
  enabled: Scalars['Boolean']['output'];
  reason?: Maybe<Scalars['String']['output']>;
};

export type ServiceInstanceAutoDeployUpdateInput = {
  enabled: Scalars['Boolean']['input'];
  environmentId: Scalars['String']['input'];
  projectId: Scalars['String']['input'];
  serviceId: Scalars['String']['input'];
};

export type ServiceInstanceAutoDeployUpdateResult = {
  __typename?: 'ServiceInstanceAutoDeployUpdateResult';
  enabled: Scalars['Boolean']['output'];
};

export type ServiceInstanceClearanceUpdateInput = {
  /** On or off. Null (or omitted) removes the service's own setting so it follows the environment's default. */
  enabled?: InputMaybe<Scalars['Boolean']['input']>;
  environmentId: Scalars['String']['input'];
  projectId: Scalars['String']['input'];
  serviceId: Scalars['String']['input'];
};

export type ServiceInstanceLimitsUpdateInput = {
  environmentId: Scalars['String']['input'];
  /** Amount of memory in GB to allocate to the service instance */
  memoryGB?: InputMaybe<Scalars['Float']['input']>;
  serviceId: Scalars['String']['input'];
  /** Number of vCPUs to allocate to the service instance */
  vCPUs?: InputMaybe<Scalars['Float']['input']>;
};

export type ServiceInstanceUpdateInput = {
  /** Instrument the service's processes with eBPF (OBI) while its tracing is on. Reaches running containers within about a minute, no redeploy needed. */
  autoInstrumentationEnabled?: InputMaybe<Scalars['Boolean']['input']>;
  buildCommand?: InputMaybe<Scalars['String']['input']>;
  builder?: InputMaybe<Builder>;
  cronSchedule?: InputMaybe<Scalars['String']['input']>;
  dockerfilePath?: InputMaybe<Scalars['String']['input']>;
  drainingSeconds?: InputMaybe<Scalars['Int']['input']>;
  healthcheckCommand?: InputMaybe<Scalars['String']['input']>;
  healthcheckPath?: InputMaybe<Scalars['String']['input']>;
  healthcheckPort?: InputMaybe<Scalars['Int']['input']>;
  healthcheckTimeout?: InputMaybe<Scalars['Int']['input']>;
  healthcheckType?: InputMaybe<HealthcheckType>;
  hideUnhealthyReplicas?: InputMaybe<Scalars['Boolean']['input']>;
  ipv6EgressEnabled?: InputMaybe<Scalars['Boolean']['input']>;
  multiRegionConfig?: InputMaybe<Scalars['JSON']['input']>;
  nixpacksPlan?: InputMaybe<Scalars['JSON']['input']>;
  numReplicas?: InputMaybe<Scalars['Int']['input']>;
  overlapSeconds?: InputMaybe<Scalars['Int']['input']>;
  preDeployCommand?: InputMaybe<Array<Scalars['String']['input']>>;
  preDeployTimeoutSeconds?: InputMaybe<Scalars['Int']['input']>;
  railwayConfigFile?: InputMaybe<Scalars['String']['input']>;
  region?: InputMaybe<Scalars['String']['input']>;
  registryCredentials?: InputMaybe<RegistryCredentialsInput>;
  restartPolicyMaxRetries?: InputMaybe<Scalars['Int']['input']>;
  restartPolicyType?: InputMaybe<RestartPolicyType>;
  rootDirectory?: InputMaybe<Scalars['String']['input']>;
  sleepApplication?: InputMaybe<Scalars['Boolean']['input']>;
  source?: InputMaybe<ServiceSourceInput>;
  startCommand?: InputMaybe<Scalars['String']['input']>;
  /** Trace requests to the service in this environment. Takes effect at the edge within seconds and in the app on the next deploy. */
  tracingEnabled?: InputMaybe<Scalars['Boolean']['input']>;
  watchPatterns?: InputMaybe<Array<Scalars['String']['input']>>;
};

/** What a service is, when it isn't an ordinary service. A Website's builds upload a release that the edge serves. */
export type ServiceKind =
  | 'WEBSITE';

export type ServiceKindUpdateInput = {
  /** WEBSITE for a Website. Null for an ordinary service. */
  kind?: InputMaybe<ServiceKind>;
  serviceId: Scalars['String']['input'];
};

export type ServiceRepoTriggersConnection = {
  __typename?: 'ServiceRepoTriggersConnection';
  edges: Array<ServiceRepoTriggersConnectionEdge>;
  pageInfo: PageInfo;
};

export type ServiceRepoTriggersConnectionEdge = {
  __typename?: 'ServiceRepoTriggersConnectionEdge';
  cursor: Scalars['String']['output'];
  node: DeploymentTrigger;
};

export type ServiceServiceInstancesConnection = {
  __typename?: 'ServiceServiceInstancesConnection';
  edges: Array<ServiceServiceInstancesConnectionEdge>;
  pageInfo: PageInfo;
};

export type ServiceServiceInstancesConnectionEdge = {
  __typename?: 'ServiceServiceInstancesConnectionEdge';
  cursor: Scalars['String']['output'];
  node: ServiceInstance;
};

export type ServiceSource = {
  __typename?: 'ServiceSource';
  image?: Maybe<Scalars['String']['output']>;
  repo?: Maybe<Scalars['String']['output']>;
};

export type ServiceSourceInput = {
  image?: InputMaybe<Scalars['String']['input']>;
  repo?: InputMaybe<Scalars['String']['input']>;
};

/** A takedown notice the customer must acknowledge before the service can deploy again. */
export type ServiceTakedownAcknowledgment = {
  __typename?: 'ServiceTakedownAcknowledgment';
  acknowledgedAt?: Maybe<Scalars['DateTime']['output']>;
  /** The person who attested. Retained after the service deploys again, so the record outlives the gate it cleared. */
  acknowledgedBy?: Maybe<UserSummary>;
  /** The attestation exactly as it was worded when it was confirmed. */
  acknowledgedStatement?: Maybe<Scalars['String']['output']>;
  clearedAt?: Maybe<Scalars['DateTime']['output']>;
  customerNotice?: Maybe<Scalars['String']['output']>;
  /** False when no customer-visible notice beyond the dashboard page was recorded, so the UI can say so rather than implying the original complaint is linked. */
  hasExternalNotice: Scalars['Boolean']['output'];
  /** Customer-safe statement of what happened and why. */
  headline: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  /** What the customer has to do before deploying again. */
  instruction: Scalars['String']['output'];
  /** The service teardown has not yet completed; acknowledgment remains unavailable. */
  isApplying: Scalars['Boolean']['output'];
  noticeKind: TakedownNoticeKind;
  /** Where to read the notice. Always resolvable: it falls back to the dashboard restriction detail page. */
  noticeUrl: Scalars['String']['output'];
  restrictionId: Scalars['String']['output'];
  /** The attestation the customer must explicitly confirm. Opening or reading the notice is not acknowledgment. */
  statement: Scalars['String']['output'];
  status: TakedownAcknowledgmentStatus;
  takenDownAt: Scalars['DateTime']['output'];
};

/** Whether a service's requests are producing spans, per exporting hop. The edge tracing a request says nothing about the app behind it. */
export type ServiceTracingStatus = {
  __typename?: 'ServiceTracingStatus';
  /** When the edge last exported a span for a request to the service; null when it never has within retention */
  lastEdgeSpanAt?: Maybe<Scalars['DateTime']['output']>;
  /** When the service's own app last exported a span; null when it never has within retention */
  lastServiceSpanAt?: Maybe<Scalars['DateTime']['output']>;
  serviceId: Scalars['String']['output'];
};

export type ServiceUpdateInput = {
  icon?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
};

export type Session = Node & {
  __typename?: 'Session';
  createdAt: Scalars['DateTime']['output'];
  expiredAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  isCurrent: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
  type: SessionType;
  updatedAt: Scalars['DateTime']['output'];
};

export type SessionType =
  | 'BROWSER'
  | 'CLI'
  | 'FORUMS';

export type SetServiceUnderAttackModeInput = {
  durationSeconds?: InputMaybe<Scalars['Int']['input']>;
  enabled: Scalars['Boolean']['input'];
  environmentId: Scalars['String']['input'];
  serviceId: Scalars['String']['input'];
};

export type SetupAgentEventTrackInput = {
  agentSessionId?: InputMaybe<Scalars['String']['input']>;
  arch?: InputMaybe<Scalars['String']['input']>;
  caller?: InputMaybe<Scalars['String']['input']>;
  cliVersion?: InputMaybe<Scalars['String']['input']>;
  configuredClients?: InputMaybe<Array<Scalars['String']['input']>>;
  errorMessage?: InputMaybe<Scalars['String']['input']>;
  installRequestId?: InputMaybe<Scalars['String']['input']>;
  isCi?: InputMaybe<Scalars['Boolean']['input']>;
  os?: InputMaybe<Scalars['String']['input']>;
  phase: Scalars['String']['input'];
  sessionId?: InputMaybe<Scalars['String']['input']>;
  success?: InputMaybe<Scalars['Boolean']['input']>;
};

export type SharedVariableConfigureInput = {
  disabledServiceIds: Array<Scalars['String']['input']>;
  enabledServiceIds: Array<Scalars['String']['input']>;
  environmentId: Scalars['String']['input'];
  name: Scalars['String']['input'];
  projectId: Scalars['String']['input'];
};

export type ShellTokenInput = {
  environmentId: Scalars['String']['input'];
  instanceId: Scalars['String']['input'];
  kind?: InputMaybe<Scalars['String']['input']>;
  port?: InputMaybe<Scalars['Int']['input']>;
  scope: Scalars['String']['input'];
  serviceId?: InputMaybe<Scalars['String']['input']>;
};

export type Signal = Node & {
  __typename?: 'Signal';
  createdAt: Scalars['DateTime']['output'];
  createdBy?: Maybe<Scalars['String']['output']>;
  default: Scalars['JSON']['output'];
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  owner: Scalars['String']['output'];
  rules: Scalars['JSON']['output'];
  type: SignalType;
  updatedAt: Scalars['DateTime']['output'];
  version: Scalars['BigInt']['output'];
  writableBy: Array<Scalars['String']['output']>;
};

export type SignalChange = Node & {
  __typename?: 'SignalChange';
  authorId?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  kind: SignalChangeKind;
  payload: Scalars['JSON']['output'];
  prevState: Scalars['JSON']['output'];
  seq: Scalars['BigInt']['output'];
  signalId: Scalars['String']['output'];
};

export type SignalChangeKind =
  | 'default_changed'
  | 'replaced'
  | 'rollback'
  | 'set'
  | 'unset';

export type SignalCreateInput = {
  default: Scalars['JSON']['input'];
  name: Scalars['String']['input'];
  owner: Scalars['String']['input'];
  type: SignalType;
  writableBy?: InputMaybe<Array<Scalars['String']['input']>>;
};

export type SignalDefaultSetInput = {
  default: Scalars['JSON']['input'];
  name: Scalars['String']['input'];
  owner: Scalars['String']['input'];
};

export type SignalDeleteInput = {
  name: Scalars['String']['input'];
  owner: Scalars['String']['input'];
};

export type SignalEvaluation = {
  __typename?: 'SignalEvaluation';
  reason: SignalEvaluationReason;
  trace: Scalars['JSON']['output'];
  value: Scalars['JSON']['output'];
};

export type SignalEvaluationReason =
  | 'DEFAULT'
  | 'SPLIT'
  | 'TARGETING_MATCH';

export type SignalReplaceInput = {
  default: Scalars['JSON']['input'];
  name: Scalars['String']['input'];
  owner: Scalars['String']['input'];
  type: SignalType;
};

export type SignalRollbackInput = {
  name: Scalars['String']['input'];
  owner: Scalars['String']['input'];
  seq: Scalars['BigInt']['input'];
};

export type SignalRuleSetInput = {
  expression: Scalars['JSON']['input'];
  name: Scalars['String']['input'];
  owner: Scalars['String']['input'];
  ruleId: Scalars['String']['input'];
  value: Scalars['JSON']['input'];
};

export type SignalRuleUnsetInput = {
  name: Scalars['String']['input'];
  owner: Scalars['String']['input'];
  ruleId: Scalars['String']['input'];
};

export type SignalType =
  | 'bool'
  | 'json'
  | 'number'
  | 'string';

export type SimilarTemplate = {
  __typename?: 'SimilarTemplate';
  code: Scalars['String']['output'];
  createdAt: Scalars['DateTime']['output'];
  creator?: Maybe<TemplateCreator>;
  deploys: Scalars['Int']['output'];
  description?: Maybe<Scalars['String']['output']>;
  health?: Maybe<Scalars['Float']['output']>;
  image?: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
  /** @deprecated Use workspaceId */
  teamId?: Maybe<Scalars['String']['output']>;
  userId?: Maybe<Scalars['String']['output']>;
  workspaceId?: Maybe<Scalars['String']['output']>;
};

export type SortOrder =
  | 'asc'
  | 'desc';

export type SpendCommitment = Node & {
  __typename?: 'SpendCommitment';
  features: Array<Scalars['SpendCommitmentFeatureId']['output']>;
  id: Scalars['ID']['output'];
  minSpendAmountCents: Scalars['Int']['output'];
};

export type SshPublicKey = Node & {
  __typename?: 'SshPublicKey';
  createdAt: Scalars['DateTime']['output'];
  fingerprint: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  publicKey: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
  userId?: Maybe<Scalars['String']['output']>;
  workspaceId?: Maybe<Scalars['String']['output']>;
};

export type SshPublicKeyCreateInput = {
  name: Scalars['String']['input'];
  publicKey: Scalars['String']['input'];
  workspaceId?: InputMaybe<Scalars['String']['input']>;
};

export type StaleWhileRevalidateConfig = {
  __typename?: 'StaleWhileRevalidateConfig';
  enabled: Scalars['Boolean']['output'];
};

export type StaleWhileRevalidateInput = {
  enabled: Scalars['Boolean']['input'];
};

export type Subscription = {
  __typename?: 'Subscription';
  /** Stream logs for a build. Prefer the `railqlRows` subscription (RailQL), which streams the same data with filtering and paging: pass the environment's `environmentId` and a query such as `build_logs{deployment=<id>}`. See https://docs.railway.com/observability/railql */
  buildLogs: Array<Log>;
  /** Subscribe to updates for a specific deployment */
  deployment: Deployment;
  /** Subscribe to deployment events for a specific deployment */
  deploymentEvents: DeploymentEvent;
  /** Subscribe to deployment instance executions for a specific deployment */
  deploymentInstanceExecutions: DeploymentInstanceExecution;
  /** Stream logs for a deployment. Prefer the `railqlRows` subscription (RailQL), which streams the same data with filtering and paging: pass the environment's `environmentId` and a query such as `logs{deployment=<id>}`. See https://docs.railway.com/observability/railql */
  deploymentLogs: Array<Log>;
  /** Stream individual DNS query logs for an environment. Prefer the `railqlRows` subscription (RailQL), which streams the same data with filtering and paging: pass the environment's `environmentId` and a query such as `dns{service=api}`. See https://docs.railway.com/observability/railql */
  dnsQueryLogs: Array<DnsQueryLog>;
  /** Stream logs for a project environment. Prefer the `railqlRows` subscription (RailQL), which streams the same data with filtering and paging: pass the environment's `environmentId` and a query such as `logs{service=api level=error}`. See https://docs.railway.com/observability/railql */
  environmentLogs: Array<Log>;
  /** Subscribe to updates for the staged patch for a single environment. */
  environmentStagedPatch: EnvironmentPatch;
  /** Stream HTTP logs for a deployment. Prefer the `railqlRows` subscription (RailQL), which streams the same data with filtering and paging: pass the environment's `environmentId` and a query such as `http{deployment=<id>}`. See https://docs.railway.com/observability/railql */
  httpLogs: Array<HttpLog>;
  /** Stream network flow logs for an environment. Prefer the `railqlRows` subscription (RailQL), which streams the same data with filtering and paging: pass the environment's `environmentId` and a query such as `flows{service=api}`. See https://docs.railway.com/observability/railql */
  networkFlowLogs: Array<NetworkFlowLog>;
  /** Subscribe to notification delivery updates (created and resolved) for the authenticated user */
  notificationDeliveryUpdated: NotificationDeliveryUpdate;
  /** Tails a Rows-typed RailQL query: the requested page first, then rows as they arrive. A row that lands up to 60 s, and within 5 000 rows, behind the tail's position (producer clocks, spans written when they end) comes later and older than rows already sent, so insert by timestamp; later or further back it is not sent. Every page's `cursors.newest` is the tail's position, past every row sent and every range read through, to resume from. Completes after 10 minutes; ends with an error after three failed polls in a row. An account can have 5 tails open at once by default; one more fails with the error code `RAILQL_TAIL_LIMIT` until one ends */
  railqlRows: RailqlRowsResult;
  /** Subscribe to migration progress updates for a volume */
  replicationProgress: VolumeReplicationProgressUpdate;
};


export type SubscriptionBuildLogsArgs = {
  deploymentId: Scalars['String']['input'];
  filter?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
};


export type SubscriptionDeploymentArgs = {
  id: Scalars['String']['input'];
};


export type SubscriptionDeploymentEventsArgs = {
  id: Scalars['String']['input'];
};


export type SubscriptionDeploymentInstanceExecutionsArgs = {
  input: DeploymentInstanceExecutionInput;
};


export type SubscriptionDeploymentLogsArgs = {
  deploymentId: Scalars['String']['input'];
  filter?: InputMaybe<Scalars['String']['input']>;
  limit?: InputMaybe<Scalars['Int']['input']>;
};


export type SubscriptionDnsQueryLogsArgs = {
  afterDate?: InputMaybe<Scalars['String']['input']>;
  afterLimit?: InputMaybe<Scalars['Int']['input']>;
  anchorDate?: InputMaybe<Scalars['String']['input']>;
  beforeDate?: InputMaybe<Scalars['String']['input']>;
  beforeLimit?: InputMaybe<Scalars['Int']['input']>;
  deploymentInstanceId?: InputMaybe<Scalars['String']['input']>;
  environmentId: Scalars['String']['input'];
  filter?: InputMaybe<Scalars['String']['input']>;
  serviceId?: InputMaybe<Scalars['String']['input']>;
};


export type SubscriptionEnvironmentLogsArgs = {
  afterDate?: InputMaybe<Scalars['String']['input']>;
  afterLimit?: InputMaybe<Scalars['Int']['input']>;
  anchorDate?: InputMaybe<Scalars['String']['input']>;
  beforeDate?: InputMaybe<Scalars['String']['input']>;
  beforeLimit?: InputMaybe<Scalars['Int']['input']>;
  environmentId: Scalars['String']['input'];
  filter?: InputMaybe<Scalars['String']['input']>;
};


export type SubscriptionEnvironmentStagedPatchArgs = {
  chatId?: InputMaybe<Scalars['String']['input']>;
  cloudAgentId?: InputMaybe<Scalars['String']['input']>;
  environmentId: Scalars['String']['input'];
};


export type SubscriptionHttpLogsArgs = {
  afterDate?: InputMaybe<Scalars['String']['input']>;
  afterLimit?: InputMaybe<Scalars['Int']['input']>;
  anchorDate?: InputMaybe<Scalars['String']['input']>;
  beforeDate?: InputMaybe<Scalars['String']['input']>;
  beforeLimit?: InputMaybe<Scalars['Int']['input']>;
  deploymentId: Scalars['String']['input'];
  filter?: InputMaybe<Scalars['String']['input']>;
};


export type SubscriptionNetworkFlowLogsArgs = {
  afterDate?: InputMaybe<Scalars['String']['input']>;
  afterLimit?: InputMaybe<Scalars['Int']['input']>;
  anchorDate?: InputMaybe<Scalars['String']['input']>;
  beforeDate?: InputMaybe<Scalars['String']['input']>;
  beforeLimit?: InputMaybe<Scalars['Int']['input']>;
  deploymentInstanceId?: InputMaybe<Scalars['String']['input']>;
  environmentId: Scalars['String']['input'];
  filter?: InputMaybe<Scalars['String']['input']>;
  serviceId?: InputMaybe<Scalars['String']['input']>;
};


export type SubscriptionRailqlRowsArgs = {
  environmentId: Scalars['String']['input'];
  query: Scalars['String']['input'];
  rows?: InputMaybe<RailqlRowsInput>;
  startDate: Scalars['DateTime']['input'];
};


export type SubscriptionReplicationProgressArgs = {
  volumeInstanceId: Scalars['String']['input'];
};

export type SubscriptionDiscount = {
  __typename?: 'SubscriptionDiscount';
  couponId: Scalars['String']['output'];
  couponName: Scalars['String']['output'];
};

export type SubscriptionItem = {
  __typename?: 'SubscriptionItem';
  itemId: Scalars['String']['output'];
  priceDollars?: Maybe<Scalars['Float']['output']>;
  priceId: Scalars['String']['output'];
  productId: Scalars['String']['output'];
  quantity?: Maybe<Scalars['BigInt']['output']>;
};

export type SubscriptionModel =
  | 'FREE'
  | 'TEAM'
  | 'USER';

export type SubscriptionPlanType =
  | 'free'
  | 'hobby'
  | 'pro'
  | 'trial';

export type SubscriptionState =
  | 'ACTIVE'
  | 'CANCELLED'
  | 'INACTIVE'
  | 'PAST_DUE'
  | 'UNPAID';

export type TcpProxy = {
  __typename?: 'TCPProxy';
  applicationPort: Scalars['Int']['output'];
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  deletedAt?: Maybe<Scalars['DateTime']['output']>;
  domain: Scalars['String']['output'];
  environmentId: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  proxyPort: Scalars['Int']['output'];
  serviceId: Scalars['String']['output'];
  syncStatus: TcpProxySyncStatus;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type TcpProxyCreateInput = {
  applicationPort: Scalars['Int']['input'];
  environmentId: Scalars['String']['input'];
  serviceId: Scalars['String']['input'];
};

export type TcpProxySyncStatus =
  | 'ACTIVE'
  | 'CREATING'
  | 'DELETED'
  | 'DELETING'
  | 'UNSPECIFIED'
  | 'UPDATING';

export type TakedownAcknowledgeInput = {
  acknowledgmentId: Scalars['String']['input'];
  /** The exact statement shown to and confirmed by the admin. */
  statement: Scalars['String']['input'];
};

export type TakedownAcknowledgmentStatus =
  | 'ACKNOWLEDGED'
  | 'CLEARED'
  | 'REQUIRED';

/** Which complaint a takedown answered. OTHER keeps generic wording rather than asserting a legal basis Railway did not record. */
export type TakedownNoticeKind =
  | 'DMCA'
  | 'OTHER'
  | 'TRADEMARK';

export type Team = Node & {
  __typename?: 'Team';
  /** @deprecated Use workspace object instead */
  adoptionHistory: Array<AdoptionInfo>;
  /** @deprecated Use workspace object instead */
  adoptionLevel: Scalars['Float']['output'];
  /** @deprecated Use workspace object instead */
  apiTokenRateLimit?: Maybe<ApiTokenRateLimit>;
  /** @deprecated Use workspace object instead */
  avatar?: Maybe<Scalars['String']['output']>;
  /** @deprecated Use workspace object instead */
  createdAt: Scalars['DateTime']['output'];
  /** @deprecated Use workspace object instead */
  customer: Customer;
  /** @deprecated Use workspace object instead */
  id: Scalars['ID']['output'];
  /** @deprecated Use workspace object instead */
  members: Array<TeamMember>;
  /** @deprecated Use workspace object instead */
  name: Scalars['String']['output'];
  /** @deprecated Use workspace object instead */
  preferredRegion?: Maybe<Scalars['String']['output']>;
  /** @deprecated Use workspace object instead */
  projects: TeamProjectsConnection;
  /** @deprecated Use workspace object instead */
  slackChannelId?: Maybe<Scalars['String']['output']>;
  /** @deprecated Use workspace object instead */
  teamPermissions: Array<TeamPermission>;
  /** @deprecated Use workspace object instead */
  updatedAt: Scalars['DateTime']['output'];
  /** @deprecated Use workspace object instead */
  workspace: Workspace;
};


export type TeamProjectsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};

export type TeamMember = {
  __typename?: 'TeamMember';
  avatar?: Maybe<Scalars['String']['output']>;
  email: Scalars['String']['output'];
  /** Only retrieved if requested by an admin */
  featureFlags?: Maybe<Array<ActiveFeatureFlag>>;
  id: Scalars['String']['output'];
  name?: Maybe<Scalars['String']['output']>;
  role: TeamRole;
};

export type TeamPermission = Node & {
  __typename?: 'TeamPermission';
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  role: TeamRole;
  updatedAt: Scalars['DateTime']['output'];
  userId: Scalars['String']['output'];
  workspaceId: Scalars['String']['output'];
};

export type TeamProjectsConnection = {
  __typename?: 'TeamProjectsConnection';
  edges: Array<TeamProjectsConnectionEdge>;
  pageInfo: PageInfo;
};

export type TeamProjectsConnectionEdge = {
  __typename?: 'TeamProjectsConnectionEdge';
  cursor: Scalars['String']['output'];
  node: Project;
};

export type TeamRole =
  | 'ADMIN'
  | 'MEMBER'
  | 'VIEWER';

export type Template = Node & {
  __typename?: 'Template';
  activeProjects: Scalars['Int']['output'];
  canvasConfig?: Maybe<Scalars['CanvasConfig']['output']>;
  category?: Maybe<Scalars['String']['output']>;
  code: Scalars['String']['output'];
  communityThreadSlug?: Maybe<Scalars['String']['output']>;
  /** @deprecated Use serializedConfig instead */
  config: Scalars['TemplateConfig']['output'];
  createdAt: Scalars['DateTime']['output'];
  creator?: Maybe<TemplateCreator>;
  demoProjectId?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  guides?: Maybe<TemplateGuide>;
  health?: Maybe<Scalars['Float']['output']>;
  id: Scalars['ID']['output'];
  image?: Maybe<Scalars['String']['output']>;
  isApproved: Scalars['Boolean']['output'];
  isOuterEdge: Scalars['Boolean']['output'];
  isV2Template: Scalars['Boolean']['output'];
  isVerified: Scalars['Boolean']['output'];
  languages?: Maybe<Array<Scalars['String']['output']>>;
  maintainer?: Maybe<MaintainerWorkspace>;
  /** @deprecated Deprecated in favor of listing the fields individually. */
  metadata: Scalars['TemplateMetadata']['output'];
  name: Scalars['String']['output'];
  projects: Scalars['Int']['output'];
  /** This template's workspace's publishing limits and usage. Null for anyone but the template's owner, and for a template with no workspace. */
  publishingAllowance?: Maybe<TemplatePublishingAllowance>;
  /** The active restriction stopping this workspace publishing templates, so a restricted author can be sent to the page that explains it and takes the appeal. Null when publishing is not restricted, and for anyone but the template's owner: the `template` query is public, and whether a workspace is under an abuse restriction is not. */
  publishingRestrictionId?: Maybe<Scalars['String']['output']>;
  readme?: Maybe<Scalars['String']['output']>;
  recentProjects: Scalars['Int']['output'];
  serializedConfig?: Maybe<Scalars['SerializedTemplateConfig']['output']>;
  services: TemplateServicesConnection;
  similarTemplates: Array<SimilarTemplate>;
  status: TemplateStatus;
  supportHealthMetrics?: Maybe<Scalars['SupportHealthMetrics']['output']>;
  tags?: Maybe<Array<Scalars['String']['output']>>;
  /** @deprecated Use workspaceId */
  teamId?: Maybe<Scalars['String']['output']>;
  totalPayout: Scalars['Float']['output'];
  updatedAt: Scalars['DateTime']['output'];
  workspaceId?: Maybe<Scalars['String']['output']>;
};


export type TemplateServicesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};

export type TemplateCloneInput = {
  code: Scalars['String']['input'];
  workspaceId?: InputMaybe<Scalars['String']['input']>;
};

export type TemplateCreator = {
  __typename?: 'TemplateCreator';
  avatar?: Maybe<Scalars['String']['output']>;
  hasPublicProfile: Scalars['Boolean']['output'];
  name?: Maybe<Scalars['String']['output']>;
  username?: Maybe<Scalars['String']['output']>;
};

export type TemplateDeleteInput = {
  workspaceId?: InputMaybe<Scalars['String']['input']>;
};

export type TemplateDeployInput = {
  environmentId?: InputMaybe<Scalars['String']['input']>;
  projectId?: InputMaybe<Scalars['String']['input']>;
  services: Array<TemplateDeployService>;
  templateCode?: InputMaybe<Scalars['String']['input']>;
  workspaceId?: InputMaybe<Scalars['String']['input']>;
};

export type TemplateDeployPayload = {
  __typename?: 'TemplateDeployPayload';
  operationId?: Maybe<Scalars['String']['output']>;
  projectId: Scalars['String']['output'];
  workflowId?: Maybe<Scalars['String']['output']>;
};

export type TemplateDeployService = {
  commit?: InputMaybe<Scalars['String']['input']>;
  /** Generate a service domain on the service's default port. Merged with serviceDomainPorts. */
  hasDomain?: InputMaybe<Scalars['Boolean']['input']>;
  healthcheckPath?: InputMaybe<Scalars['String']['input']>;
  id: Scalars['String']['input'];
  isPrivate?: InputMaybe<Scalars['Boolean']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  owner?: InputMaybe<Scalars['String']['input']>;
  preDeployCommand?: InputMaybe<Array<Scalars['String']['input']>>;
  rootDirectory?: InputMaybe<Scalars['String']['input']>;
  /** Generate a service domain per target port, in addition to hasDomain. */
  serviceDomainPorts?: InputMaybe<Array<Scalars['Int']['input']>>;
  serviceIcon?: InputMaybe<Scalars['String']['input']>;
  serviceName: Scalars['String']['input'];
  startCommand?: InputMaybe<Scalars['String']['input']>;
  /** Merged with tcpProxyApplicationPorts. */
  tcpProxyApplicationPort?: InputMaybe<Scalars['Int']['input']>;
  tcpProxyApplicationPorts?: InputMaybe<Array<Scalars['Int']['input']>>;
  template: Scalars['String']['input'];
  variables?: InputMaybe<Scalars['EnvironmentVariables']['input']>;
  volumes?: InputMaybe<Array<Scalars['TemplateVolume']['input']>>;
};

export type TemplateDeployV2Input = {
  environmentId?: InputMaybe<Scalars['String']['input']>;
  /** An existing database service to convert. If you pass a cluster's proxy service, Railway uses the database behind it. */
  existingRootServiceId?: InputMaybe<Scalars['String']['input']>;
  projectId?: InputMaybe<Scalars['String']['input']>;
  serializedConfig: Scalars['SerializedTemplateConfig']['input'];
  /** If true, create resources and patch but don't deploy. Returns patchId for later commit. */
  stageOnly?: InputMaybe<Scalars['Boolean']['input']>;
  /** The template's share code. Required to deploy another workspace's unpublished template that ships a private repository. */
  templateCode?: InputMaybe<Scalars['String']['input']>;
  templateId: Scalars['String']['input'];
  workspaceId?: InputMaybe<Scalars['String']['input']>;
};

export type TemplateGenerateInput = {
  environmentId?: InputMaybe<Scalars['String']['input']>;
  projectId: Scalars['String']['input'];
};

export type TemplateGuide = {
  __typename?: 'TemplateGuide';
  post?: Maybe<Scalars['String']['output']>;
  video?: Maybe<Scalars['String']['output']>;
};

export type TemplateMetrics = {
  __typename?: 'TemplateMetrics';
  activeDeployments: Scalars['Int']['output'];
  deploymentsLast90Days: Scalars['Int']['output'];
  earningsLast30Days: Scalars['Float']['output'];
  earningsLast90Days: Scalars['Float']['output'];
  eligibleForSupportBonus: Scalars['Boolean']['output'];
  supportHealth: Scalars['Float']['output'];
  templateHealth: Scalars['Float']['output'];
  totalDeployments: Scalars['Int']['output'];
  totalEarnings: Scalars['Float']['output'];
};

export type TemplatePublishInput = {
  category: Scalars['String']['input'];
  demoProjectId?: InputMaybe<Scalars['String']['input']>;
  description: Scalars['String']['input'];
  image?: InputMaybe<Scalars['String']['input']>;
  readme: Scalars['String']['input'];
  workspaceId?: InputMaybe<Scalars['String']['input']>;
};

/** How many templates this template's workspace may have live, and how many it has. New publishes are also rate limited per day; that limit is not reported here and surfaces as an error when hit. See https://docs.railway.com/templates/publish-and-share#publishing-limits */
export type TemplatePublishingAllowance = {
  __typename?: 'TemplatePublishingAllowance';
  /** Why the live limit stops this template being published, or null when it doesn't. Always null for a template that is already live: limits gate going live, not edits. */
  blockedReason?: Maybe<Scalars['String']['output']>;
  /** Distinct other workspaces that have deployed any of this workspace's templates. */
  deployingWorkspaces: Scalars['Int']['output'];
  /** Deploying workspaces it takes to raise the live limit by one. */
  deployingWorkspacesPerExtraLive: Scalars['Int']['output'];
  /** Null when exempt. */
  liveLimit?: Maybe<Scalars['Int']['output']>;
  liveTemplates: Scalars['Int']['output'];
  status: TemplatePublishingStatus;
  workspaceAgeDays: Scalars['Int']['output'];
};

export type TemplatePublishingStatus =
  /** Railway, Enterprise and partner workspaces: no limits. */
  | 'EXEMPT'
  /** Held to the limits on this allowance. */
  | 'LIMITED';

export type TemplateRevertInput = {
  /** The environment ID containing the cluster */
  environmentId: Scalars['String']['input'];
  /** The group ID to delete when reverting */
  groupId?: InputMaybe<Scalars['String']['input']>;
  /** The project ID containing the cluster */
  projectId: Scalars['String']['input'];
  /** The root service ID of the HA cluster to revert */
  rootServiceId: Scalars['String']['input'];
  /** If true, stage changes instead of deploying. Returns patchId. */
  stageOnly?: InputMaybe<Scalars['Boolean']['input']>;
  /** The template code to revert (e.g., 'ha-postgres') */
  templateCode: Scalars['String']['input'];
};

export type TemplateSearchResult = {
  __typename?: 'TemplateSearchResult';
  code: Scalars['String']['output'];
  creatorName?: Maybe<Scalars['String']['output']>;
  deploymentCount: Scalars['Int']['output'];
  description?: Maybe<Scalars['String']['output']>;
  healthScore?: Maybe<Scalars['Float']['output']>;
  id: Scalars['String']['output'];
  image?: Maybe<Scalars['String']['output']>;
  isVerified: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
};

export type TemplateService = Node & {
  __typename?: 'TemplateService';
  config: Scalars['TemplateServiceConfig']['output'];
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  templateId: Scalars['String']['output'];
  updatedAt: Scalars['DateTime']['output'];
};

export type TemplateServiceSourceEjectInput = {
  projectId: Scalars['String']['input'];
  repoName: Scalars['String']['input'];
  repoOwner: Scalars['String']['input'];
  /** Provide multiple serviceIds when ejecting services from a monorepo. */
  serviceIds: Array<Scalars['String']['input']>;
  upstreamUrl: Scalars['String']['input'];
};

export type TemplateServicesConnection = {
  __typename?: 'TemplateServicesConnection';
  edges: Array<TemplateServicesConnectionEdge>;
  pageInfo: PageInfo;
};

export type TemplateServicesConnectionEdge = {
  __typename?: 'TemplateServicesConnectionEdge';
  cursor: Scalars['String']['output'];
  node: TemplateService;
};

export type TemplateStatus =
  | 'HIDDEN'
  | 'PUBLISHED'
  | 'UNPUBLISHED';

/** One span of a trace */
export type TraceSpan = {
  __typename?: 'TraceSpan';
  /** Which hop exported the span: edge, proxy or service */
  component: Scalars['String']['output'];
  deploymentId?: Maybe<Scalars['String']['output']>;
  deploymentInstanceId?: Maybe<Scalars['String']['output']>;
  durationMs: Scalars['Float']['output'];
  events: Array<TraceSpanEvent>;
  /** INTERNAL, SERVER, CLIENT, PRODUCER, CONSUMER or UNSPECIFIED */
  kind: Scalars['String']['output'];
  links: Array<TraceSpanLink>;
  name: Scalars['String']['output'];
  /** Absent on a root span */
  parentSpanId?: Maybe<Scalars['String']['output']>;
  /** Resource attributes as exported, without the railway.* keys Railway promotes into typed fields, and with cloud.region as the airport code of the region (edge/<pop> on an edge span) */
  resourceAttributes: Scalars['JSON']['output'];
  /** Railway service the span belongs to, when known */
  serviceId?: Maybe<Scalars['String']['output']>;
  /** The exporter's service.name resource attribute */
  serviceName: Scalars['String']['output'];
  spanAttributes: Scalars['JSON']['output'];
  /** 16 lower-case hex characters */
  spanId: Scalars['String']['output'];
  /** ISO timestamp */
  startedAt: Scalars['String']['output'];
  /** UNSET, OK or ERROR */
  statusCode: Scalars['String']['output'];
  statusMessage: Scalars['String']['output'];
  traceId: Scalars['String']['output'];
};

/** A timestamped event on a span */
export type TraceSpanEvent = {
  __typename?: 'TraceSpanEvent';
  attributes: Scalars['JSON']['output'];
  name: Scalars['String']['output'];
  timestamp: Scalars['String']['output'];
};

/** A link from a span to a span in another trace */
export type TraceSpanLink = {
  __typename?: 'TraceSpanLink';
  spanId: Scalars['String']['output'];
  traceId: Scalars['String']['output'];
};

/** One trace of an environment: the request as a whole, summarised from its spans */
export type TraceSummary = {
  __typename?: 'TraceSummary';
  /** From the earliest span start to the latest span end */
  durationMs: Scalars['Float']['output'];
  /** Spans with an error status */
  errorCount: Scalars['Int']['output'];
  /** Whether the edge exported any span of the trace */
  hasEdge: Scalars['Boolean']['output'];
  /** Which hop exported the root span: edge (hikari), proxy (tcp-proxy) or service */
  rootComponent: Scalars['String']['output'];
  /** The root span's server.address, when it set one */
  rootServerAddress?: Maybe<Scalars['String']['output']>;
  /** Railway service the root span belongs to */
  rootServiceId: Scalars['String']['output'];
  /** The root span's service.name */
  rootServiceName: Scalars['String']['output'];
  /** Name of the root span, or of the earliest span when the root is missing */
  rootSpanName: Scalars['String']['output'];
  /** The root span's url.path, when it set one */
  rootUrlPath?: Maybe<Scalars['String']['output']>;
  /** service.name of the earliest span a service exported; null when the request never reached one */
  serviceName?: Maybe<Scalars['String']['output']>;
  spanCount: Scalars['Int']['output'];
  /** Start of the earliest span (ISO timestamp) */
  startedAt: Scalars['String']['output'];
  /** W3C trace id, 32 lower-case hex characters */
  traceId: Scalars['String']['output'];
};

export type TrustedDomain = {
  __typename?: 'TrustedDomain';
  autoJoinEnabled: Scalars['Boolean']['output'];
  domainName: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  role: Scalars['String']['output'];
  status: TrustedDomainStatus;
  verificationData: TrustedDomainVerificationData;
  verificationType: Scalars['String']['output'];
  workspaceId: Scalars['String']['output'];
};

export type TrustedDomainStatus =
  | 'FAILED'
  | 'PENDING'
  | 'VERIFIED';

export type TrustedDomainVerificationData = {
  __typename?: 'TrustedDomainVerificationData';
  dnsHost?: Maybe<Scalars['String']['output']>;
  domainMatch?: Maybe<Domain>;
  domainStatus?: Maybe<CustomDomainStatus>;
  token?: Maybe<Scalars['String']['output']>;
};

export type TwoFactorInfo = {
  __typename?: 'TwoFactorInfo';
  hasRecoveryCodes: Scalars['Boolean']['output'];
  isVerified: Scalars['Boolean']['output'];
};

export type TwoFactorInfoCreateInput = {
  token: Scalars['String']['input'];
};

export type TwoFactorInfoSecret = {
  __typename?: 'TwoFactorInfoSecret';
  secret: Scalars['String']['output'];
  uri: Scalars['String']['output'];
};

export type TwoFactorInfoValidateInput = {
  token: Scalars['String']['input'];
  twoFactorLinkingKey?: InputMaybe<Scalars['String']['input']>;
};

export type TwoFactorMethodCompliance =
  | 'AUTHENTICATOR'
  | 'PASSKEY';

export type TwoFactorMethodProjectWorkspace =
  | 'AUTHENTICATOR'
  | 'PASSKEY';

export type UpdateNotificationRuleInput = {
  channelConfigs?: InputMaybe<Array<Scalars['NotificationChannelConfig']['input']>>;
  ephemeralEnvironments?: InputMaybe<Scalars['Boolean']['input']>;
  eventTypes?: InputMaybe<Array<Scalars['String']['input']>>;
  severities?: InputMaybe<Array<NotificationSeverity>>;
};

export type UpdateServiceEdgeConfigInput = {
  config: EdgeConfigInput;
  environmentId: Scalars['String']['input'];
  serviceId: Scalars['String']['input'];
};

export type UpdateServiceEdgeRulesInput = {
  edgeRules?: InputMaybe<Scalars['JSON']['input']>;
  environmentId: Scalars['String']['input'];
  serviceId: Scalars['String']['input'];
};

export type UsageLimit = Node & {
  __typename?: 'UsageLimit';
  agentHardLimitCents?: Maybe<Scalars['Int']['output']>;
  agentSoftLimitCents?: Maybe<Scalars['Int']['output']>;
  customerId: Scalars['String']['output'];
  hardLimit?: Maybe<Scalars['Int']['output']>;
  id: Scalars['ID']['output'];
  isOverLimit: Scalars['Boolean']['output'];
  softLimit: Scalars['Int']['output'];
};

export type UsageLimitRemoveInput = {
  customerId: Scalars['String']['input'];
};

export type UsageLimitSetInput = {
  customerId: Scalars['String']['input'];
  hardLimitDollars?: InputMaybe<Scalars['Int']['input']>;
  softLimitDollars: Scalars['Int']['input'];
};

export type User = Node & {
  __typename?: 'User';
  agreedFairUse: Scalars['Boolean']['output'];
  apiTokenRateLimit?: Maybe<ApiTokenRateLimit>;
  avatar?: Maybe<Scalars['String']['output']>;
  /** @deprecated Resolve via the user's workspaces and check for an active BAN restriction. This field will be removed after the WorkspaceRestriction migration completes. */
  banReason?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['DateTime']['output'];
  email: Scalars['String']['output'];
  featureFlags: Array<ActiveFeatureFlag>;
  /** @deprecated Priority Boarding is the PRIORITY_BOARDING entry of `featureFlags`. BETA is reported while it is on. */
  flags: Array<UserFlag>;
  githubProviderId?: Maybe<Scalars['String']['output']>;
  githubUsername?: Maybe<Scalars['String']['output']>;
  has2FA: Scalars['Boolean']['output'];
  hasPasskeys: Scalars['Boolean']['output'];
  id: Scalars['ID']['output'];
  isAdmin: Scalars['Boolean']['output'];
  isConductor: Scalars['Boolean']['output'];
  isVerified: Scalars['Boolean']['output'];
  lastLogin: Scalars['DateTime']['output'];
  name?: Maybe<Scalars['String']['output']>;
  platformFeatureFlags: Array<ActivePlatformFlag>;
  profile?: Maybe<UserProfile>;
  /** @deprecated This field will not return anything anymore, go through the workspace's projects */
  projects: UserProjectsConnection;
  providerAuths: UserProviderAuthsConnection;
  registrationStatus: RegistrationStatus;
  riskLevel?: Maybe<Scalars['Float']['output']>;
  termsAgreedOn?: Maybe<Scalars['DateTime']['output']>;
  username?: Maybe<Scalars['String']['output']>;
  /** @deprecated Use user.workspaces instead, no user are associated to a workspace */
  workspace?: Maybe<Workspace>;
  /** Workspaces user is member of */
  workspaces: Array<Workspace>;
};


export type UserProjectsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type UserProviderAuthsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};

export type UserFlag =
  | 'BETA';

export type UserFlagsRemoveInput = {
  flags: Array<UserFlag>;
  userId?: InputMaybe<Scalars['String']['input']>;
};

export type UserFlagsSetInput = {
  flags: Array<UserFlag>;
  userId?: InputMaybe<Scalars['String']['input']>;
};

export type UserKickbackEarnings = {
  __typename?: 'UserKickbackEarnings';
  total_amount: Scalars['Float']['output'];
};

export type UserProfile = {
  __typename?: 'UserProfile';
  bio?: Maybe<Scalars['String']['output']>;
  isPublic: Scalars['Boolean']['output'];
  website?: Maybe<Scalars['String']['output']>;
};

export type UserProfileResponse = {
  __typename?: 'UserProfileResponse';
  avatar?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['String']['output'];
  name?: Maybe<Scalars['String']['output']>;
  profile: UserProfile;
  /** Gets all public projects for a user. */
  publicProjects: UserProfileResponsePublicProjectsConnection;
  /** @deprecated There are no personal templates anymore, they all belong to a workspace */
  publishedTemplates: Array<SimilarTemplate>;
  totalDeploys: Scalars['Int']['output'];
  username?: Maybe<Scalars['String']['output']>;
};


export type UserProfileResponsePublicProjectsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};

export type UserProfileResponsePublicProjectsConnection = {
  __typename?: 'UserProfileResponsePublicProjectsConnection';
  edges: Array<UserProfileResponsePublicProjectsConnectionEdge>;
  pageInfo: PageInfo;
};

export type UserProfileResponsePublicProjectsConnectionEdge = {
  __typename?: 'UserProfileResponsePublicProjectsConnectionEdge';
  cursor: Scalars['String']['output'];
  node: Project;
};

export type UserProfileUpdateInput = {
  bio?: InputMaybe<Scalars['String']['input']>;
  isPublic: Scalars['Boolean']['input'];
  website?: InputMaybe<Scalars['String']['input']>;
};

export type UserProjectsConnection = {
  __typename?: 'UserProjectsConnection';
  edges: Array<UserProjectsConnectionEdge>;
  pageInfo: PageInfo;
};

export type UserProjectsConnectionEdge = {
  __typename?: 'UserProjectsConnectionEdge';
  cursor: Scalars['String']['output'];
  node: Project;
};

export type UserProviderAuthsConnection = {
  __typename?: 'UserProviderAuthsConnection';
  edges: Array<UserProviderAuthsConnectionEdge>;
  pageInfo: PageInfo;
};

export type UserProviderAuthsConnectionEdge = {
  __typename?: 'UserProviderAuthsConnectionEdge';
  cursor: Scalars['String']['output'];
  node: ProviderAuth;
};

export type UserSummary = {
  __typename?: 'UserSummary';
  avatar?: Maybe<Scalars['String']['output']>;
  email: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  name?: Maybe<Scalars['String']['output']>;
  username?: Maybe<Scalars['String']['output']>;
};

export type ValidateServiceEdgeRulesInput = {
  edgeRules: Scalars['JSON']['input'];
  environmentId: Scalars['String']['input'];
  serviceId: Scalars['String']['input'];
};

export type Variable = Node & {
  __typename?: 'Variable';
  createdAt: Scalars['DateTime']['output'];
  environment: Environment;
  environmentId?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  isSealed: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
  plugin: Plugin;
  /** @deprecated Plugins have been removed */
  pluginId?: Maybe<Scalars['String']['output']>;
  references: Array<Scalars['String']['output']>;
  service: Service;
  serviceId?: Maybe<Scalars['String']['output']>;
  updatedAt: Scalars['DateTime']['output'];
};

export type VariableCollectionUpsertInput = {
  environmentId: Scalars['String']['input'];
  projectId: Scalars['String']['input'];
  /** When set to true, removes all existing variables before upserting the new collection. */
  replace?: InputMaybe<Scalars['Boolean']['input']>;
  serviceId?: InputMaybe<Scalars['String']['input']>;
  /** Skip deploys for affected services */
  skipDeploys?: InputMaybe<Scalars['Boolean']['input']>;
  variables: Scalars['EnvironmentVariables']['input'];
};

export type VariableDeleteInput = {
  environmentId: Scalars['String']['input'];
  name: Scalars['String']['input'];
  projectId: Scalars['String']['input'];
  serviceId?: InputMaybe<Scalars['String']['input']>;
};

export type VariableUpsertInput = {
  environmentId: Scalars['String']['input'];
  name: Scalars['String']['input'];
  projectId: Scalars['String']['input'];
  serviceId?: InputMaybe<Scalars['String']['input']>;
  /** Skip deploys for affected services */
  skipDeploys?: InputMaybe<Scalars['Boolean']['input']>;
  value: Scalars['String']['input'];
};

export type Volume = Node & {
  __typename?: 'Volume';
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
  project: Project;
  projectId: Scalars['String']['output'];
  /** @deprecated Use environment.volumeInstances for properly scoped access control */
  volumeInstances: VolumeVolumeInstancesConnection;
};


export type VolumeVolumeInstancesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};

export type VolumeCreateInput = {
  /** The environment to deploy the volume instances into. If `null`, the volume will not be deployed to any environment. `undefined` will deploy to all environments. */
  environmentId?: InputMaybe<Scalars['String']['input']>;
  /** The path in the container to mount the volume to */
  mountPath: Scalars['String']['input'];
  /** The project to create the volume in */
  projectId: Scalars['String']['input'];
  /** The region to create the volume instances in. If not provided, the default region will be used. */
  region?: InputMaybe<Scalars['String']['input']>;
  /** The service to attach the volume to. If not provided, the volume will be disconnected. */
  serviceId?: InputMaybe<Scalars['String']['input']>;
};

export type VolumeInstance = Node & {
  __typename?: 'VolumeInstance';
  createdAt: Scalars['DateTime']['output'];
  currentSizeMB: Scalars['Float']['output'];
  deletedAt?: Maybe<Scalars['DateTime']['output']>;
  environment: Environment;
  environmentId: Scalars['String']['output'];
  externalId?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  isPendingDeletion: Scalars['Boolean']['output'];
  mountPath: Scalars['String']['output'];
  region?: Maybe<Scalars['String']['output']>;
  service: Service;
  serviceId?: Maybe<Scalars['String']['output']>;
  sizeMB: Scalars['Int']['output'];
  state?: Maybe<VolumeState>;
  volume: Volume;
  volumeId: Scalars['String']['output'];
};

export type VolumeInstanceBackup = {
  __typename?: 'VolumeInstanceBackup';
  createdAt: Scalars['DateTime']['output'];
  creatorId?: Maybe<Scalars['String']['output']>;
  expiresAt?: Maybe<Scalars['DateTime']['output']>;
  externalId: Scalars['String']['output'];
  id: Scalars['String']['output'];
  name?: Maybe<Scalars['String']['output']>;
  referencedMB?: Maybe<Scalars['Int']['output']>;
  scheduleId?: Maybe<Scalars['String']['output']>;
  usedMB?: Maybe<Scalars['Int']['output']>;
  volumeInstanceSizeMB?: Maybe<Scalars['Int']['output']>;
};

/** Where a backup is restored. IN_PLACE: a staged change swaps the restored volume onto the service the backup came from. NEW_SERVICE: a copy of that service is staged in the same environment with the restored volume, and the source service is not changed. */
export type VolumeInstanceBackupRestoreDestination =
  | 'IN_PLACE'
  | 'NEW_SERVICE';

export type VolumeInstanceBackupSchedule = Node & {
  __typename?: 'VolumeInstanceBackupSchedule';
  createdAt: Scalars['DateTime']['output'];
  cron: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  kind: VolumeInstanceBackupScheduleKind;
  name: Scalars['String']['output'];
  retentionSeconds?: Maybe<Scalars['Int']['output']>;
};

export type VolumeInstanceBackupScheduleKind =
  | 'DAILY'
  | 'MONTHLY'
  | 'WEEKLY';

export type VolumeInstanceReplicationProgress = {
  __typename?: 'VolumeInstanceReplicationProgress';
  bytesTransferred: Scalars['BigInt']['output'];
  percentComplete: Scalars['Float']['output'];
  timestamp: Scalars['DateTime']['output'];
  transferRateMbps?: Maybe<Scalars['Float']['output']>;
};

export type VolumeInstanceUpdateInput = {
  /** The mount path of the volume instance. If not provided, the mount path will not be updated. */
  mountPath?: InputMaybe<Scalars['String']['input']>;
  /** The service to attach the volume to. If not provided, the volume will be disconnected. */
  serviceId?: InputMaybe<Scalars['String']['input']>;
  /** The state of the volume instance. If not provided, the state will not be updated. */
  state?: InputMaybe<VolumeState>;
};

export type VolumeReplicationProgressUpdate = {
  __typename?: 'VolumeReplicationProgressUpdate';
  currentSnapshot: VolumeSnapshotReplicationProgressUpdate;
  destExternalId: Scalars['String']['output'];
  destRegion?: Maybe<Scalars['String']['output']>;
  destStackerId?: Maybe<Scalars['String']['output']>;
  error?: Maybe<Scalars['String']['output']>;
  estimatedTimeRemainingMs?: Maybe<Scalars['BigInt']['output']>;
  history: Array<VolumeInstanceReplicationProgress>;
  nbSnapshots: Scalars['Int']['output'];
  offlineBytesTransferred: Scalars['BigInt']['output'];
  offlineTotalBytes: Scalars['BigInt']['output'];
  onlineBytesTransferred: Scalars['BigInt']['output'];
  onlineTotalBytes: Scalars['BigInt']['output'];
  percentComplete: Scalars['Float']['output'];
  snapshotsSizes: Array<Scalars['BigInt']['output']>;
  srcExternalId: Scalars['String']['output'];
  srcRegion?: Maybe<Scalars['String']['output']>;
  srcStackerId?: Maybe<Scalars['String']['output']>;
  status: ReplicateVolumeInstanceStatus;
  transferRateMbps?: Maybe<Scalars['Float']['output']>;
};

export type VolumeSnapshotReplicationProgressUpdate = {
  __typename?: 'VolumeSnapshotReplicationProgressUpdate';
  bytesTransferred: Scalars['BigInt']['output'];
  compressedBytesTransferred: Scalars['BigInt']['output'];
  compressedTransferRateMbps?: Maybe<Scalars['Float']['output']>;
  elapsedMs: Scalars['Int']['output'];
  error?: Maybe<Scalars['String']['output']>;
  estimatedTimeRemainingMs?: Maybe<Scalars['BigInt']['output']>;
  index: Scalars['Int']['output'];
  percentComplete: Scalars['Float']['output'];
  startedAt?: Maybe<Scalars['DateTime']['output']>;
  status: ReplicateVolumeInstanceSnapshotStatus;
  totalBytes: Scalars['BigInt']['output'];
  transferRateMbps?: Maybe<Scalars['Float']['output']>;
};

export type VolumeState =
  | 'DELETED'
  | 'DELETING'
  | 'ERROR'
  | 'MIGRATING'
  | 'MIGRATION_PENDING'
  | 'READY'
  | 'RESTORING'
  | 'UPDATING';

export type VolumeUpdateInput = {
  /** The name of the volume */
  name?: InputMaybe<Scalars['String']['input']>;
};

export type VolumeVolumeInstancesConnection = {
  __typename?: 'VolumeVolumeInstancesConnection';
  edges: Array<VolumeVolumeInstancesConnectionEdge>;
  pageInfo: PageInfo;
};

export type VolumeVolumeInstancesConnectionEdge = {
  __typename?: 'VolumeVolumeInstancesConnectionEdge';
  cursor: Scalars['String']['output'];
  node: VolumeInstance;
};

export type WebhookHeaderInput = {
  name: Scalars['String']['input'];
  value: Scalars['String']['input'];
};

export type WithdrawalPlatformTypes =
  | 'BMAC'
  | 'GITHUB'
  | 'PAYPAL'
  | 'STRIPE_CONNECT';

export type WorkflowId = {
  __typename?: 'WorkflowId';
  /** Why MySQL archive continuity could not be verified. The restore remains allowed and its image performs the authoritative replay check. */
  archiveContinuityUnverifiedReason?: Maybe<Scalars['String']['output']>;
  /** For MySQL PITR restores, whether archive continuity was verified before the workflow started. */
  archiveContinuityVerified?: Maybe<Scalars['Boolean']['output']>;
  workflowId?: Maybe<Scalars['String']['output']>;
};

export type WorkflowResult = {
  __typename?: 'WorkflowResult';
  error?: Maybe<Scalars['String']['output']>;
  status: WorkflowStatus;
};

export type WorkflowStatus =
  | 'Complete'
  | 'Error'
  | 'NotFound'
  | 'Running';

export type Workspace = Node & {
  __typename?: 'Workspace';
  accessGroups: WorkspaceAccessGroupsConnection;
  adoptionHistory: Array<AdoptionInfo>;
  adoptionLevel: Scalars['Float']['output'];
  /** @deprecated Deprecated regions are no longer supported. */
  allowDeprecatedRegions?: Maybe<Scalars['Boolean']['output']>;
  apiTokenRateLimit?: Maybe<ApiTokenRateLimit>;
  avatar?: Maybe<Scalars['String']['output']>;
  /** @deprecated Use `workspace.restriction` and check for an active BAN restriction. This field will be removed after the WorkspaceRestriction migration completes. */
  banReason?: Maybe<Scalars['String']['output']>;
  createdAt: Scalars['DateTime']['output'];
  customer: Customer;
  discordRole?: Maybe<Scalars['String']['output']>;
  /** Whether 2FA enforcement is enabled for this workspace. */
  has2FAEnforcement: Scalars['Boolean']['output'];
  /** Whether automatic deployment diagnosis is enabled for this workspace. */
  hasAutomaticDiagnosis: Scalars['Boolean']['output'];
  /** Whether this workspace has access to guardrails policies. */
  hasGuardrailsAccess: Scalars['Boolean']['output'];
  /** Whether this workspace has a signed HIPAA Business Associate Agreement, from either the legacy hasBAA flag or the HIPAA_BAA spend commitment feature. */
  hasHipaaBAA: Scalars['Boolean']['output'];
  hasSAML: Scalars['Boolean']['output'];
  id: Scalars['ID']['output'];
  identityProviders: WorkspaceIdentityProvidersConnection;
  members: Array<WorkspaceMember>;
  name: Scalars['String']['output'];
  partnerProfile?: Maybe<PartnerProfile>;
  plan: Plan;
  preferredRegion?: Maybe<Scalars['String']['output']>;
  /** Total number of projects in this workspace. Used by the dashboard to show an exact count without paginating through every project. */
  projectCount: Scalars['Int']['output'];
  projects: WorkspaceProjectsConnection;
  /** Whether the current user's access is redacted due to pending 2FA requirement. Returns true if the user is a workspace member, workspace has 2FA enforcement enabled, and the current user needs to enable 2FA. */
  redactedDueTo2FAPending: Scalars['Boolean']['output'];
  referredUsers: Array<ReferralUser>;
  restrictProjectVisibilityToGroups: Scalars['Boolean']['output'];
  slackChannelId?: Maybe<Scalars['String']['output']>;
  /** @deprecated Use plan field instead */
  subscriptionModel: SubscriptionModel;
  subscriptionPlanLimit?: Maybe<Scalars['SubscriptionPlanLimit']['output']>;
  /** @deprecated Teams are being removed from the system, don't use it */
  team?: Maybe<Team>;
  updatedAt: Scalars['DateTime']['output'];
  /** Get a list of user emails in the workspace who do not have verified 2FA enabled. Returns an empty array if all users have 2FA enabled. */
  usersWithout2FA: Array<Scalars['String']['output']>;
};


export type WorkspaceAccessGroupsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type WorkspaceIdentityProvidersArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


export type WorkspaceProjectCountArgs = {
  includeDeleted?: InputMaybe<Scalars['Boolean']['input']>;
};


export type WorkspaceProjectsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};

export type WorkspaceAccessGroupsConnection = {
  __typename?: 'WorkspaceAccessGroupsConnection';
  edges: Array<WorkspaceAccessGroupsConnectionEdge>;
  pageInfo: PageInfo;
};

export type WorkspaceAccessGroupsConnectionEdge = {
  __typename?: 'WorkspaceAccessGroupsConnectionEdge';
  cursor: Scalars['String']['output'];
  node: AccessGroup;
};

export type WorkspaceIdPConnection = {
  __typename?: 'WorkspaceIdPConnection';
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  provider?: Maybe<Scalars['String']['output']>;
  status: WorkspaceIdPConnectionStatus;
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

export type WorkspaceIdPConnectionStatus =
  | 'ACTIVE'
  | 'DRAFT'
  | 'INACTIVE'
  | 'PENDING'
  | 'VALIDATING';

export type WorkspaceIdentityProvider = Node & {
  __typename?: 'WorkspaceIdentityProvider';
  connection: WorkspaceIdPConnection;
  createdAt: Scalars['DateTime']['output'];
  enforcementEnabledAt?: Maybe<Scalars['DateTime']['output']>;
  id: Scalars['ID']['output'];
  updatedAt: Scalars['DateTime']['output'];
  workspace: Workspace;
  workspaceId: Scalars['String']['output'];
};

export type WorkspaceIdentityProvidersConnection = {
  __typename?: 'WorkspaceIdentityProvidersConnection';
  edges: Array<WorkspaceIdentityProvidersConnectionEdge>;
  pageInfo: PageInfo;
};

export type WorkspaceIdentityProvidersConnectionEdge = {
  __typename?: 'WorkspaceIdentityProvidersConnectionEdge';
  cursor: Scalars['String']['output'];
  node: WorkspaceIdentityProvider;
};

export type WorkspaceInviteCodeCreateInput = {
  role: Scalars['String']['input'];
};

export type WorkspaceMember = {
  __typename?: 'WorkspaceMember';
  avatar?: Maybe<Scalars['String']['output']>;
  email: Scalars['String']['output'];
  /** Only retrieved if requested by an admin */
  featureFlags?: Maybe<Array<ActiveFeatureFlag>>;
  id: Scalars['String']['output'];
  name?: Maybe<Scalars['String']['output']>;
  role: TeamRole;
  /** Only retrieved if requested by an admin */
  twoFactorAuthEnabled?: Maybe<Scalars['Boolean']['output']>;
};

export type WorkspacePermissionChangeInput = {
  role: TeamRole;
  userId: Scalars['String']['input'];
  workspaceId: Scalars['String']['input'];
};

export type WorkspacePolicy = Node & {
  __typename?: 'WorkspacePolicy';
  deploySourceAllowlist: WorkspacePolicyDeploySourceAllowlistConnection;
  id: Scalars['ID']['output'];
  restrictDeploysToAllowedSources: Scalars['Boolean']['output'];
  restrictPublicTcpProxies: Scalars['Boolean']['output'];
  restrictRailwayDomainGeneration: Scalars['Boolean']['output'];
};


export type WorkspacePolicyDeploySourceAllowlistArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};

export type WorkspacePolicyDeploySourceAllowlist = Node & {
  __typename?: 'WorkspacePolicyDeploySourceAllowlist';
  addedBy?: Maybe<UserSummary>;
  createdAt: Scalars['DateTime']['output'];
  id: Scalars['ID']['output'];
  sourceIcon?: Maybe<Scalars['String']['output']>;
  sourceId: Scalars['String']['output'];
  sourceName: Scalars['String']['output'];
  sourceType: WorkspacePolicyDeploySourceType;
};

export type WorkspacePolicyDeploySourceAllowlistConnection = {
  __typename?: 'WorkspacePolicyDeploySourceAllowlistConnection';
  edges: Array<WorkspacePolicyDeploySourceAllowlistConnectionEdge>;
  pageInfo: PageInfo;
};

export type WorkspacePolicyDeploySourceAllowlistConnectionEdge = {
  __typename?: 'WorkspacePolicyDeploySourceAllowlistConnectionEdge';
  cursor: Scalars['String']['output'];
  node: WorkspacePolicyDeploySourceAllowlist;
};

export type WorkspacePolicyDeploySourceType =
  | 'GITHUB_ORG';

export type WorkspacePolicyItemUpdateInput = {
  enabled: Scalars['Boolean']['input'];
  policy: WorkspacePolicyName;
};

export type WorkspacePolicyName =
  | 'RESTRICT_DEPLOYS_TO_ALLOWED_SOURCES'
  | 'RESTRICT_PUBLIC_TCP_PROXIES'
  | 'RESTRICT_RAILWAY_DOMAIN_GENERATION';

export type WorkspacePolicySelectableDeploySource = {
  __typename?: 'WorkspacePolicySelectableDeploySource';
  sourceIcon?: Maybe<Scalars['String']['output']>;
  sourceId: Scalars['String']['output'];
  sourceName: Scalars['String']['output'];
  sourceType: WorkspacePolicyDeploySourceType;
};

export type WorkspaceProjectsConnection = {
  __typename?: 'WorkspaceProjectsConnection';
  edges: Array<WorkspaceProjectsConnectionEdge>;
  pageInfo: PageInfo;
};

export type WorkspaceProjectsConnectionEdge = {
  __typename?: 'WorkspaceProjectsConnectionEdge';
  cursor: Scalars['String']['output'];
  node: Project;
};

export type WorkspaceTrustedDomainCreateInput = {
  domainName: Scalars['String']['input'];
  role: Scalars['String']['input'];
  workspaceId: Scalars['String']['input'];
};

export type WorkspaceTrustedDomainUpdateInput = {
  autoJoinEnabled?: InputMaybe<Scalars['Boolean']['input']>;
  id: Scalars['String']['input'];
  role?: InputMaybe<Scalars['String']['input']>;
};

export type WorkspaceUpdateInput = {
  avatar?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  preferredRegion?: InputMaybe<Scalars['String']['input']>;
};

export type WorkspaceUserInviteInput = {
  code: Scalars['String']['input'];
  email: Scalars['String']['input'];
};

export type WorkspaceUserRemoveInput = {
  userId: Scalars['String']['input'];
};

/** A build requested from @RailwayAgent on X, as its claim page shows it to the signed-in user. */
export type XAgentClaimInfo = {
  __typename?: 'XAgentClaimInfo';
  buildId: Scalars['String']['output'];
  claimableWorkspaces: Array<XAgentClaimWorkspace>;
  connectedXUsername?: Maybe<Scalars['String']['output']>;
  expiresAt?: Maybe<Scalars['DateTime']['output']>;
  intent: Scalars['String']['output'];
  matchesOwner: Scalars['Boolean']['output'];
  ownerUsername: Scalars['String']['output'];
  previewUrl: Scalars['String']['output'];
  status: XAgentClaimStatus;
};

export type XAgentClaimResult = {
  __typename?: 'XAgentClaimResult';
  projectId: Scalars['String']['output'];
  projectUrl: Scalars['String']['output'];
  workspaceId: Scalars['String']['output'];
};

export type XAgentClaimStatus =
  | 'CLAIMABLE'
  | 'CLAIMED'
  | 'UNAVAILABLE'
  | 'UNDER_REVIEW';

export type XAgentClaimWorkspace = {
  __typename?: 'XAgentClaimWorkspace';
  id: Scalars['String']['output'];
  name: Scalars['String']['output'];
};

export type CustomerTogglePayoutsToCreditsInput = {
  isWithdrawingToCredits: Scalars['Boolean']['input'];
};

export type RailwayProjectTokenQueryVariables = Exact<{ [key: string]: never; }>;


export type RailwayProjectTokenQuery = { __typename?: 'Query', projectToken: { __typename?: 'ProjectToken', projectId: string, environmentId: string } };

export type RailwaySandboxFieldsFragment = { __typename?: 'Sandbox', id: string, status: SandboxStatus, networkIsolation: SandboxNetworkIsolation, environmentId: string, region: string, sleeping: boolean, sleepAfterIdleMinutes?: number | null, destroyAfterIdleMinutes?: number | null, createdAt: string, image?: string | null, failureReason?: SandboxFailureReason | null, idleTimeoutMinutes?: number | null, domains: Array<{ __typename?: 'SandboxDomain', prefix: string, port: number, domain: string }> };

export type RailwaySandboxQueryVariables = Exact<{
  environmentId: Scalars['String']['input'];
  id: Scalars['String']['input'];
}>;


export type RailwaySandboxQuery = { __typename?: 'Query', sandbox?: { __typename?: 'Sandbox', id: string, status: SandboxStatus, networkIsolation: SandboxNetworkIsolation, environmentId: string, region: string, sleeping: boolean, sleepAfterIdleMinutes?: number | null, destroyAfterIdleMinutes?: number | null, createdAt: string, image?: string | null, failureReason?: SandboxFailureReason | null, idleTimeoutMinutes?: number | null, domains: Array<{ __typename?: 'SandboxDomain', prefix: string, port: number, domain: string }> } | null };

export type RailwaySandboxesQueryVariables = Exact<{
  environmentId: Scalars['String']['input'];
  first?: InputMaybe<Scalars['Int']['input']>;
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
}>;


export type RailwaySandboxesQuery = { __typename?: 'Query', sandboxes: { __typename?: 'QuerySandboxesConnection', edges: Array<{ __typename?: 'QuerySandboxesConnectionEdge', node: { __typename?: 'Sandbox', id: string, status: SandboxStatus, networkIsolation: SandboxNetworkIsolation, environmentId: string, region: string, sleeping: boolean, sleepAfterIdleMinutes?: number | null, destroyAfterIdleMinutes?: number | null, createdAt: string, image?: string | null, failureReason?: SandboxFailureReason | null, idleTimeoutMinutes?: number | null, domains: Array<{ __typename?: 'SandboxDomain', prefix: string, port: number, domain: string }> } }>, pageInfo: { __typename?: 'PageInfo', hasNextPage: boolean, endCursor?: string | null } } };

export type RailwaySandboxCreateMutationVariables = Exact<{
  input: SandboxCreateInput;
}>;


export type RailwaySandboxCreateMutation = { __typename?: 'Mutation', sandboxCreate: { __typename?: 'Sandbox', id: string, status: SandboxStatus, networkIsolation: SandboxNetworkIsolation, environmentId: string, region: string, sleeping: boolean, sleepAfterIdleMinutes?: number | null, destroyAfterIdleMinutes?: number | null, createdAt: string, image?: string | null, failureReason?: SandboxFailureReason | null, idleTimeoutMinutes?: number | null, domains: Array<{ __typename?: 'SandboxDomain', prefix: string, port: number, domain: string }> } };

export type RailwaySandboxDestroyMutationVariables = Exact<{
  id: Scalars['String']['input'];
  environmentId: Scalars['String']['input'];
}>;


export type RailwaySandboxDestroyMutation = { __typename?: 'Mutation', sandboxDestroy?: { __typename?: 'Sandbox', id: string, status: SandboxStatus, networkIsolation: SandboxNetworkIsolation, environmentId: string, region: string, sleeping: boolean, sleepAfterIdleMinutes?: number | null, destroyAfterIdleMinutes?: number | null, createdAt: string, image?: string | null, failureReason?: SandboxFailureReason | null, idleTimeoutMinutes?: number | null, domains: Array<{ __typename?: 'SandboxDomain', prefix: string, port: number, domain: string }> } | null };

export type RailwaySandboxHeartbeatMutationVariables = Exact<{
  id: Scalars['String']['input'];
  environmentId: Scalars['String']['input'];
}>;


export type RailwaySandboxHeartbeatMutation = { __typename?: 'Mutation', sandboxHeartbeat?: { __typename?: 'Sandbox', id: string, status: SandboxStatus, networkIsolation: SandboxNetworkIsolation, environmentId: string, region: string, sleeping: boolean, sleepAfterIdleMinutes?: number | null, destroyAfterIdleMinutes?: number | null, createdAt: string, image?: string | null, failureReason?: SandboxFailureReason | null, idleTimeoutMinutes?: number | null, domains: Array<{ __typename?: 'SandboxDomain', prefix: string, port: number, domain: string }> } | null };

export type RailwaySandboxTemplateBuildFieldsFragment = { __typename?: 'SandboxTemplateBuild', id: string, status: SandboxTemplateBuildStatus, environmentId: string };

export type RailwaySandboxTemplateBuildMutationVariables = Exact<{
  environmentId: Scalars['String']['input'];
  input: SandboxTemplateInput;
}>;


export type RailwaySandboxTemplateBuildMutation = { __typename?: 'Mutation', sandboxTemplateBuild: { __typename?: 'SandboxTemplateBuild', id: string, status: SandboxTemplateBuildStatus, environmentId: string } };

export type RailwaySandboxTemplateBuildStatusQueryVariables = Exact<{
  environmentId: Scalars['String']['input'];
  id: Scalars['ID']['input'];
}>;


export type RailwaySandboxTemplateBuildStatusQuery = { __typename?: 'Query', sandboxTemplateBuild: { __typename?: 'SandboxTemplateBuild', id: string, status: SandboxTemplateBuildStatus, environmentId: string } };

export type RailwaySandboxCheckpointFieldsFragment = { __typename?: 'SandboxCheckpoint', id: string, key: string, environmentId: string, createdAt: string };

export type RailwaySandboxCheckpointsQueryVariables = Exact<{
  environmentId: Scalars['String']['input'];
}>;


export type RailwaySandboxCheckpointsQuery = { __typename?: 'Query', sandboxCheckpoints: Array<{ __typename?: 'SandboxCheckpoint', id: string, key: string, environmentId: string, createdAt: string }> };

export type RailwaySandboxCheckpointCreateMutationVariables = Exact<{
  environmentId: Scalars['String']['input'];
  name: Scalars['String']['input'];
  sandboxId: Scalars['String']['input'];
}>;


export type RailwaySandboxCheckpointCreateMutation = { __typename?: 'Mutation', sandboxCheckpointCreate: { __typename?: 'SandboxCheckpoint', id: string, key: string, environmentId: string, createdAt: string } };

export type RailwaySandboxCheckpointRenameMutationVariables = Exact<{
  environmentId: Scalars['String']['input'];
  id: Scalars['ID']['input'];
  name: Scalars['String']['input'];
}>;


export type RailwaySandboxCheckpointRenameMutation = { __typename?: 'Mutation', sandboxCheckpointRename: { __typename?: 'SandboxCheckpoint', id: string, key: string, environmentId: string, createdAt: string } };

export type RailwaySandboxCheckpointDeleteMutationVariables = Exact<{
  environmentId: Scalars['String']['input'];
  id: Scalars['ID']['input'];
}>;


export type RailwaySandboxCheckpointDeleteMutation = { __typename?: 'Mutation', sandboxCheckpointDelete: boolean };

export type RailwaySandboxSessionFieldsFragment = { __typename?: 'SandboxSession', name: string, kind: SandboxSessionKind, attached: boolean, command: string, foregroundActive?: boolean | null, createdAt?: string | null, runState: { __typename?: 'SandboxSessionRunState', running: boolean, exitCode: number, exitedAt?: string | null } };

export type RailwaySandboxSessionsQueryVariables = Exact<{
  environmentId: Scalars['String']['input'];
  id: Scalars['String']['input'];
  after?: InputMaybe<Scalars['String']['input']>;
}>;


export type RailwaySandboxSessionsQuery = { __typename?: 'Query', sandboxSessions?: { __typename?: 'QuerySandboxSessionsConnection', edges: Array<{ __typename?: 'QuerySandboxSessionsConnectionEdge', node: { __typename?: 'SandboxSession', name: string, kind: SandboxSessionKind, attached: boolean, command: string, foregroundActive?: boolean | null, createdAt?: string | null, runState: { __typename?: 'SandboxSessionRunState', running: boolean, exitCode: number, exitedAt?: string | null } } }>, pageInfo: { __typename?: 'PageInfo', hasNextPage: boolean, endCursor?: string | null } } | null };

export type RailwaySandboxExecMutationVariables = Exact<{
  environmentId: Scalars['String']['input'];
  id: Scalars['String']['input'];
  command: Scalars['String']['input'];
  timeoutSec?: InputMaybe<Scalars['Int']['input']>;
}>;


export type RailwaySandboxExecMutation = { __typename?: 'Mutation', sandboxExec: { __typename?: 'SandboxExecResult', exitCode: number, stdout: string, stderr: string, truncated: boolean, timedOut: boolean } };

export type RailwayGenerateShellTokenMutationVariables = Exact<{
  input: ShellTokenInput;
}>;


export type RailwayGenerateShellTokenMutation = { __typename?: 'Mutation', generateShellToken: string };

export const RailwaySandboxFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"RailwaySandboxFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Sandbox"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"networkIsolation"}},{"kind":"Field","name":{"kind":"Name","value":"domains"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"prefix"}},{"kind":"Field","name":{"kind":"Name","value":"port"}},{"kind":"Field","name":{"kind":"Name","value":"domain"}}]}},{"kind":"Field","name":{"kind":"Name","value":"environmentId"}},{"kind":"Field","name":{"kind":"Name","value":"region"}},{"kind":"Field","name":{"kind":"Name","value":"sleeping"}},{"kind":"Field","name":{"kind":"Name","value":"sleepAfterIdleMinutes"}},{"kind":"Field","name":{"kind":"Name","value":"destroyAfterIdleMinutes"}},{"kind":"Field","alias":{"kind":"Name","value":"idleTimeoutMinutes"},"name":{"kind":"Name","value":"destroyAfterIdleMinutes"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"image"}},{"kind":"Field","name":{"kind":"Name","value":"failureReason"}}]}}]} as unknown as DocumentNode<RailwaySandboxFieldsFragment, unknown>;
export const RailwaySandboxTemplateBuildFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"RailwaySandboxTemplateBuildFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"SandboxTemplateBuild"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"environmentId"}}]}}]} as unknown as DocumentNode<RailwaySandboxTemplateBuildFieldsFragment, unknown>;
export const RailwaySandboxCheckpointFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"RailwaySandboxCheckpointFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"SandboxCheckpoint"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"key"}},{"kind":"Field","name":{"kind":"Name","value":"environmentId"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}}]}}]} as unknown as DocumentNode<RailwaySandboxCheckpointFieldsFragment, unknown>;
export const RailwaySandboxSessionFieldsFragmentDoc = {"kind":"Document","definitions":[{"kind":"FragmentDefinition","name":{"kind":"Name","value":"RailwaySandboxSessionFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"SandboxSession"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"kind"}},{"kind":"Field","name":{"kind":"Name","value":"runState"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"running"}},{"kind":"Field","name":{"kind":"Name","value":"exitCode"}},{"kind":"Field","name":{"kind":"Name","value":"exitedAt"}}]}},{"kind":"Field","name":{"kind":"Name","value":"attached"}},{"kind":"Field","name":{"kind":"Name","value":"command"}},{"kind":"Field","name":{"kind":"Name","value":"foregroundActive"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}}]}}]} as unknown as DocumentNode<RailwaySandboxSessionFieldsFragment, unknown>;
export const RailwayProjectTokenDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"RailwayProjectToken"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"projectToken"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"projectId"}},{"kind":"Field","name":{"kind":"Name","value":"environmentId"}}]}}]}}]} as unknown as DocumentNode<RailwayProjectTokenQuery, RailwayProjectTokenQueryVariables>;
export const RailwaySandboxDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"RailwaySandbox"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"environmentId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"sandbox"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"environmentId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"environmentId"}}},{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"RailwaySandboxFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"RailwaySandboxFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Sandbox"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"networkIsolation"}},{"kind":"Field","name":{"kind":"Name","value":"domains"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"prefix"}},{"kind":"Field","name":{"kind":"Name","value":"port"}},{"kind":"Field","name":{"kind":"Name","value":"domain"}}]}},{"kind":"Field","name":{"kind":"Name","value":"environmentId"}},{"kind":"Field","name":{"kind":"Name","value":"region"}},{"kind":"Field","name":{"kind":"Name","value":"sleeping"}},{"kind":"Field","name":{"kind":"Name","value":"sleepAfterIdleMinutes"}},{"kind":"Field","name":{"kind":"Name","value":"destroyAfterIdleMinutes"}},{"kind":"Field","alias":{"kind":"Name","value":"idleTimeoutMinutes"},"name":{"kind":"Name","value":"destroyAfterIdleMinutes"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"image"}},{"kind":"Field","name":{"kind":"Name","value":"failureReason"}}]}}]} as unknown as DocumentNode<RailwaySandboxQuery, RailwaySandboxQueryVariables>;
export const RailwaySandboxesDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"RailwaySandboxes"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"environmentId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"first"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"after"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"before"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"last"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"sandboxes"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"environmentId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"environmentId"}}},{"kind":"Argument","name":{"kind":"Name","value":"first"},"value":{"kind":"Variable","name":{"kind":"Name","value":"first"}}},{"kind":"Argument","name":{"kind":"Name","value":"after"},"value":{"kind":"Variable","name":{"kind":"Name","value":"after"}}},{"kind":"Argument","name":{"kind":"Name","value":"before"},"value":{"kind":"Variable","name":{"kind":"Name","value":"before"}}},{"kind":"Argument","name":{"kind":"Name","value":"last"},"value":{"kind":"Variable","name":{"kind":"Name","value":"last"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"edges"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"node"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"RailwaySandboxFields"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"pageInfo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"hasNextPage"}},{"kind":"Field","name":{"kind":"Name","value":"endCursor"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"RailwaySandboxFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Sandbox"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"networkIsolation"}},{"kind":"Field","name":{"kind":"Name","value":"domains"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"prefix"}},{"kind":"Field","name":{"kind":"Name","value":"port"}},{"kind":"Field","name":{"kind":"Name","value":"domain"}}]}},{"kind":"Field","name":{"kind":"Name","value":"environmentId"}},{"kind":"Field","name":{"kind":"Name","value":"region"}},{"kind":"Field","name":{"kind":"Name","value":"sleeping"}},{"kind":"Field","name":{"kind":"Name","value":"sleepAfterIdleMinutes"}},{"kind":"Field","name":{"kind":"Name","value":"destroyAfterIdleMinutes"}},{"kind":"Field","alias":{"kind":"Name","value":"idleTimeoutMinutes"},"name":{"kind":"Name","value":"destroyAfterIdleMinutes"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"image"}},{"kind":"Field","name":{"kind":"Name","value":"failureReason"}}]}}]} as unknown as DocumentNode<RailwaySandboxesQuery, RailwaySandboxesQueryVariables>;
export const RailwaySandboxCreateDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RailwaySandboxCreate"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"SandboxCreateInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"sandboxCreate"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"RailwaySandboxFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"RailwaySandboxFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Sandbox"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"networkIsolation"}},{"kind":"Field","name":{"kind":"Name","value":"domains"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"prefix"}},{"kind":"Field","name":{"kind":"Name","value":"port"}},{"kind":"Field","name":{"kind":"Name","value":"domain"}}]}},{"kind":"Field","name":{"kind":"Name","value":"environmentId"}},{"kind":"Field","name":{"kind":"Name","value":"region"}},{"kind":"Field","name":{"kind":"Name","value":"sleeping"}},{"kind":"Field","name":{"kind":"Name","value":"sleepAfterIdleMinutes"}},{"kind":"Field","name":{"kind":"Name","value":"destroyAfterIdleMinutes"}},{"kind":"Field","alias":{"kind":"Name","value":"idleTimeoutMinutes"},"name":{"kind":"Name","value":"destroyAfterIdleMinutes"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"image"}},{"kind":"Field","name":{"kind":"Name","value":"failureReason"}}]}}]} as unknown as DocumentNode<RailwaySandboxCreateMutation, RailwaySandboxCreateMutationVariables>;
export const RailwaySandboxDestroyDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RailwaySandboxDestroy"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"environmentId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"sandboxDestroy"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"Argument","name":{"kind":"Name","value":"environmentId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"environmentId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"RailwaySandboxFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"RailwaySandboxFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Sandbox"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"networkIsolation"}},{"kind":"Field","name":{"kind":"Name","value":"domains"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"prefix"}},{"kind":"Field","name":{"kind":"Name","value":"port"}},{"kind":"Field","name":{"kind":"Name","value":"domain"}}]}},{"kind":"Field","name":{"kind":"Name","value":"environmentId"}},{"kind":"Field","name":{"kind":"Name","value":"region"}},{"kind":"Field","name":{"kind":"Name","value":"sleeping"}},{"kind":"Field","name":{"kind":"Name","value":"sleepAfterIdleMinutes"}},{"kind":"Field","name":{"kind":"Name","value":"destroyAfterIdleMinutes"}},{"kind":"Field","alias":{"kind":"Name","value":"idleTimeoutMinutes"},"name":{"kind":"Name","value":"destroyAfterIdleMinutes"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"image"}},{"kind":"Field","name":{"kind":"Name","value":"failureReason"}}]}}]} as unknown as DocumentNode<RailwaySandboxDestroyMutation, RailwaySandboxDestroyMutationVariables>;
export const RailwaySandboxHeartbeatDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RailwaySandboxHeartbeat"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"environmentId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"sandboxHeartbeat"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"Argument","name":{"kind":"Name","value":"environmentId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"environmentId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"RailwaySandboxFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"RailwaySandboxFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"Sandbox"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"networkIsolation"}},{"kind":"Field","name":{"kind":"Name","value":"domains"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"prefix"}},{"kind":"Field","name":{"kind":"Name","value":"port"}},{"kind":"Field","name":{"kind":"Name","value":"domain"}}]}},{"kind":"Field","name":{"kind":"Name","value":"environmentId"}},{"kind":"Field","name":{"kind":"Name","value":"region"}},{"kind":"Field","name":{"kind":"Name","value":"sleeping"}},{"kind":"Field","name":{"kind":"Name","value":"sleepAfterIdleMinutes"}},{"kind":"Field","name":{"kind":"Name","value":"destroyAfterIdleMinutes"}},{"kind":"Field","alias":{"kind":"Name","value":"idleTimeoutMinutes"},"name":{"kind":"Name","value":"destroyAfterIdleMinutes"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}},{"kind":"Field","name":{"kind":"Name","value":"image"}},{"kind":"Field","name":{"kind":"Name","value":"failureReason"}}]}}]} as unknown as DocumentNode<RailwaySandboxHeartbeatMutation, RailwaySandboxHeartbeatMutationVariables>;
export const RailwaySandboxTemplateBuildDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RailwaySandboxTemplateBuild"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"environmentId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"SandboxTemplateInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"sandboxTemplateBuild"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"environmentId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"environmentId"}}},{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"RailwaySandboxTemplateBuildFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"RailwaySandboxTemplateBuildFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"SandboxTemplateBuild"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"environmentId"}}]}}]} as unknown as DocumentNode<RailwaySandboxTemplateBuildMutation, RailwaySandboxTemplateBuildMutationVariables>;
export const RailwaySandboxTemplateBuildStatusDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"RailwaySandboxTemplateBuildStatus"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"environmentId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"sandboxTemplateBuild"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"environmentId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"environmentId"}}},{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"RailwaySandboxTemplateBuildFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"RailwaySandboxTemplateBuildFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"SandboxTemplateBuild"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"environmentId"}}]}}]} as unknown as DocumentNode<RailwaySandboxTemplateBuildStatusQuery, RailwaySandboxTemplateBuildStatusQueryVariables>;
export const RailwaySandboxCheckpointsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"RailwaySandboxCheckpoints"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"environmentId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"sandboxCheckpoints"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"environmentId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"environmentId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"RailwaySandboxCheckpointFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"RailwaySandboxCheckpointFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"SandboxCheckpoint"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"key"}},{"kind":"Field","name":{"kind":"Name","value":"environmentId"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}}]}}]} as unknown as DocumentNode<RailwaySandboxCheckpointsQuery, RailwaySandboxCheckpointsQueryVariables>;
export const RailwaySandboxCheckpointCreateDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RailwaySandboxCheckpointCreate"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"environmentId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"name"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"sandboxId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"sandboxCheckpointCreate"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"environmentId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"environmentId"}}},{"kind":"Argument","name":{"kind":"Name","value":"name"},"value":{"kind":"Variable","name":{"kind":"Name","value":"name"}}},{"kind":"Argument","name":{"kind":"Name","value":"sandboxId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"sandboxId"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"RailwaySandboxCheckpointFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"RailwaySandboxCheckpointFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"SandboxCheckpoint"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"key"}},{"kind":"Field","name":{"kind":"Name","value":"environmentId"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}}]}}]} as unknown as DocumentNode<RailwaySandboxCheckpointCreateMutation, RailwaySandboxCheckpointCreateMutationVariables>;
export const RailwaySandboxCheckpointRenameDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RailwaySandboxCheckpointRename"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"environmentId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"name"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"sandboxCheckpointRename"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"environmentId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"environmentId"}}},{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"Argument","name":{"kind":"Name","value":"name"},"value":{"kind":"Variable","name":{"kind":"Name","value":"name"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"RailwaySandboxCheckpointFields"}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"RailwaySandboxCheckpointFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"SandboxCheckpoint"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"key"}},{"kind":"Field","name":{"kind":"Name","value":"environmentId"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}}]}}]} as unknown as DocumentNode<RailwaySandboxCheckpointRenameMutation, RailwaySandboxCheckpointRenameMutationVariables>;
export const RailwaySandboxCheckpointDeleteDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RailwaySandboxCheckpointDelete"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"environmentId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"sandboxCheckpointDelete"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"environmentId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"environmentId"}}},{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}}]}]}}]} as unknown as DocumentNode<RailwaySandboxCheckpointDeleteMutation, RailwaySandboxCheckpointDeleteMutationVariables>;
export const RailwaySandboxSessionsDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"RailwaySandboxSessions"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"environmentId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"after"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"sandboxSessions"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"environmentId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"environmentId"}}},{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"Argument","name":{"kind":"Name","value":"after"},"value":{"kind":"Variable","name":{"kind":"Name","value":"after"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"edges"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"node"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"FragmentSpread","name":{"kind":"Name","value":"RailwaySandboxSessionFields"}}]}}]}},{"kind":"Field","name":{"kind":"Name","value":"pageInfo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"hasNextPage"}},{"kind":"Field","name":{"kind":"Name","value":"endCursor"}}]}}]}}]}},{"kind":"FragmentDefinition","name":{"kind":"Name","value":"RailwaySandboxSessionFields"},"typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"SandboxSession"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"kind"}},{"kind":"Field","name":{"kind":"Name","value":"runState"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"running"}},{"kind":"Field","name":{"kind":"Name","value":"exitCode"}},{"kind":"Field","name":{"kind":"Name","value":"exitedAt"}}]}},{"kind":"Field","name":{"kind":"Name","value":"attached"}},{"kind":"Field","name":{"kind":"Name","value":"command"}},{"kind":"Field","name":{"kind":"Name","value":"foregroundActive"}},{"kind":"Field","name":{"kind":"Name","value":"createdAt"}}]}}]} as unknown as DocumentNode<RailwaySandboxSessionsQuery, RailwaySandboxSessionsQueryVariables>;
export const RailwaySandboxExecDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RailwaySandboxExec"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"environmentId"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"id"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"command"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"timeoutSec"}},"type":{"kind":"NamedType","name":{"kind":"Name","value":"Int"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"sandboxExec"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"environmentId"},"value":{"kind":"Variable","name":{"kind":"Name","value":"environmentId"}}},{"kind":"Argument","name":{"kind":"Name","value":"id"},"value":{"kind":"Variable","name":{"kind":"Name","value":"id"}}},{"kind":"Argument","name":{"kind":"Name","value":"command"},"value":{"kind":"Variable","name":{"kind":"Name","value":"command"}}},{"kind":"Argument","name":{"kind":"Name","value":"timeoutSec"},"value":{"kind":"Variable","name":{"kind":"Name","value":"timeoutSec"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"exitCode"}},{"kind":"Field","name":{"kind":"Name","value":"stdout"}},{"kind":"Field","name":{"kind":"Name","value":"stderr"}},{"kind":"Field","name":{"kind":"Name","value":"truncated"}},{"kind":"Field","name":{"kind":"Name","value":"timedOut"}}]}}]}}]} as unknown as DocumentNode<RailwaySandboxExecMutation, RailwaySandboxExecMutationVariables>;
export const RailwayGenerateShellTokenDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RailwayGenerateShellToken"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"input"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"ShellTokenInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"generateShellToken"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"input"},"value":{"kind":"Variable","name":{"kind":"Name","value":"input"}}}]}]}}]} as unknown as DocumentNode<RailwayGenerateShellTokenMutation, RailwayGenerateShellTokenMutationVariables>;