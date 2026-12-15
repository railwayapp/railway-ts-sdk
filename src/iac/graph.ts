import type {
  BucketConfig,
  BuildConfig,
  DeployConfig,
  EnvironmentConfig,
  ServiceConfig,
  ServiceNetworking,
  ServiceSource,
  VariableConfig,
  VolumeConfig,
  VolumeMount,
} from "./schema.js";

export const RAILWAY_GRAPH_VERSION = 1 as const;

export type GraphVersion = typeof RAILWAY_GRAPH_VERSION;
export type ResourceType = "service" | "database" | "volume" | "bucket" | "group";
export type ResourceAddress = `${ResourceType}.${string}`;

export interface RailwayGraph {
  version: GraphVersion;
  project: ProjectNode;
  environments: EnvironmentNode[];
  resources: ResourceNode[];
  edges: Edge[];
}

export interface ProjectNode {
  name: string;
}

export interface EnvironmentNode {
  name: string;
}

export interface GraphResourceBase {
  /** Deterministic graph handle. Remote Railway IDs live in bindings/lock state. */
  address: ResourceAddress;
  type: ResourceType;
  name: string;
  groupId?: string;
}

export type ResourceNode = ServiceNode | DatabaseNode | VolumeNode | BucketNode | GroupNode;

export type ServiceKind = "empty" | "github" | "docker-image" | "database" | "function" | "template";

export interface SourceConfig extends ServiceSource {
  type: "github" | "image" | "empty" | "template";
  repo?: string | null;
  image?: string | null;
  template?: string | null;
}

export interface ServiceNode extends GraphResourceBase {
  address: `service.${string}`;
  type: "service";
  kind: ServiceKind;
  source?: SourceConfig;
  build?: BuildConfig;
  deploy?: DeployConfig;
  networking?: ServiceNetworking;
  variables?: Record<string, VariableValue>;
  volumeMounts?: Record<string, VolumeMount | null>;
  // volumeConfig carries an inline-declared volume's config to the compiler, which
  // hoists it onto the synthesized volume resource and strips it from the wire graph.
  volumeAttachments?: Record<string, { volume: ResourceAddress; mountPath: string; backupSchedules?: VolumeMount["backupSchedules"]; volumeConfig?: VolumeConfig }>;
  configFile?: string;
  parentServiceId?: string;
  groupId?: string;
  clusterRole?: ServiceConfig["clusterRole"];
  replicaConfig?: ServiceConfig["replicaConfig"];
  clusterDisplay?: ServiceConfig["clusterDisplay"];
  tracing?: ServiceConfig["tracing"];
  cdn?: ServiceConfig["cdn"];
}

export interface DatabaseNode extends Omit<ServiceNode, "address" | "id" | "type" | "kind"> {
  address: `database.${string}`;
  type: "database";
  kind: "database";
  engine: "postgres" | "mysql" | "redis" | "mongo" | "private";
  image: string;
  /** The image is an engine helper's default. The CLI plans the image the database runs, or its template's for a new one. */
  defaultImage?: true;
  output: string;
  defaultMountPath?: string;
  volume?: {
    sizeMB?: number | null;
    region?: string | null;
    alerts?: VolumeConfig["alerts"];
    allowOnlineResize?: boolean | null;
    backupSchedules?: VolumeMount["backupSchedules"];
  };
}

export interface VolumeNode extends GraphResourceBase {
  address: `volume.${string}`;
  type: "volume";
  config?: VolumeConfig;
  backupSchedules?: VolumeMount["backupSchedules"];
}

export interface BucketNode extends GraphResourceBase {
  address: `bucket.${string}`;
  type: "bucket";
  config?: BucketConfig;
}

export interface GroupNode extends GraphResourceBase {
  address: `group.${string}`;
  type: "group";
  color?: string;
  icon?: string;
  isCollapsed?: boolean;
}

export type VariableValue =
  | ({ type: "literal" } & VariableConfig)
  | { type: "reference"; resource: ResourceAddress; output: string }
  | { type: "sharedReference"; name: string }
  | { type: "preserve" }
  | { type: "raw"; value: VariableConfig };

export interface Edge {
  from: ResourceAddress;
  to: ResourceAddress;
  type: "variable" | "mount" | "group";
  key?: string;
}

export type GroupableResourceNode = ResourceNode;
export type GroupableResourceInput = GroupableResourceNode | GroupableResourceNode[];
export type ProjectResourceInput = ResourceNode | ResourceNode[];

/**
 * Which service variables the file owns. Omitting the block is the default:
 * managed, nothing ignored.
 */
export interface ProjectVariables {
  /** `true` (the default): the file owns every variable on its services, so a variable on Railway must be declared, marked `preserve()`, or ignored. `false`: IaC never reads or writes variables, and declaring `env` on a service is an error. */
  managed?: boolean;
  /** Variables left alone on Railway while managed: `KEY` matches a key on any service, `service/KEY` on one service, and `*` matches any run of characters, as in `RAILWAY_*`. */
  ignore?: string[];
}

export interface ProjectDefinition {
  name: string;
  /** Project UUID. A label in `name` does not choose the target. */
  id?: string;
  environments?: string[];
  resources?: ProjectResourceInput[];
  /** @deprecated Use resources instead. */
  services?: ProjectResourceInput[];
  variables?: ProjectVariables;
}

export interface GraphCompileOptions {
  serviceIdsByName?: Record<string, string>;
  existingServiceIds?: string[];
  volumeIdsByServiceName?: Record<string, string>;
  volumeIdsByName?: Record<string, string>;
  bucketIdsByName?: Record<string, string>;
}

export interface CompileResult {
  graph: RailwayGraph;
  desiredConfig: EnvironmentConfig;
}

export interface GraphIndex {
  byAddress: Map<ResourceAddress, ResourceNode>;
  byTypeAndName: Map<`${ResourceType}:${string}`, ResourceNode>;
}

export function resourceAddress(type: ResourceType, name: string): ResourceAddress {
  return `${type}.${name}` as ResourceAddress;
}

export function indexGraph(graph: RailwayGraph): GraphIndex {
  const byAddress = new Map<ResourceAddress, ResourceNode>();
  const byTypeAndName = new Map<`${ResourceType}:${string}`, ResourceNode>();

  for (const resource of graph.resources) {
    byAddress.set(resource.address, resource);
    byTypeAndName.set(`${resource.type}:${resource.name}`, resource);
  }

  return { byAddress, byTypeAndName };
}

export function validateGraph(graph: RailwayGraph): string[] {
  const errors: string[] = [];
  if (graph.version !== RAILWAY_GRAPH_VERSION) errors.push(`Unsupported graph version: ${graph.version}`);

  const addresses = new Set<ResourceAddress>();
  for (const resource of graph.resources) {
    if (addresses.has(resource.address)) errors.push(`Duplicate resource address: ${resource.address}`);
    addresses.add(resource.address);
  }

  for (const edge of graph.edges) {
    if (!addresses.has(edge.from)) errors.push(`Edge references missing source: ${edge.from}`);
    if (!addresses.has(edge.to)) errors.push(`Edge references missing target: ${edge.to}`);
  }

  return errors;
}
