import data from '../generated/api-data.json';

export const apiVersion: string | null = data.version;

// The JSON Schema keywords emitted by the CIRCUS API generator.
export interface Schema {
  type?: string | string[];
  description?: string;
  properties?: Record<string, Schema>;
  required?: string[];
  additionalProperties?: boolean | Schema;
  items?: Schema | false;
  prefixItems?: Schema[];
  anyOf?: Schema[];
  oneOf?: Schema[];
  enum?: unknown[];
  const?: unknown;
  default?: unknown;
  format?: string;
  pattern?: string;
  minimum?: number;
  exclusiveMinimum?: number;
  maximum?: number;
  minLength?: number;
  maxLength?: number;
  minItems?: number;
  maxItems?: number;
}

export interface RouteDef {
  verb: string;
  path: string;
  description: string;
  noAuthentication?: boolean;
  requiredGlobalPrivilege?: string | string[];
  requiredProjectPrivilege?: string | string[];
  requiredPluginPrivilege?: string | string[];
  requiredSeriesDomainCheck?: string | boolean;
  pathParams?: Schema;
  query?: Schema;
  expectedContentType?: string;
  request?: Schema;
  responseStatus: number;
  responseContentTypes: string[];
  response?: Schema;
}

interface CategoryDef {
  category: string;
  name: string;
  description?: string;
  routes: RouteDef[];
}

const categoryOrder = [
  'series',
  'projects',
  'cases',
  'blob',
  'plugins',
  'plugin-jobs',
  'plugin-job-queue',
  'mylists',
  'progress',
  'login-info',
  'users',
  'admin/onetime-urls',
  'status'
];

const position = (category: string) => {
  const index = categoryOrder.indexOf(category);
  return index < 0 ? categoryOrder.length : index;
};

const categories = data.groups as CategoryDef[];
export const apiGroups = categories
  .map(group => ({
    ...group,
    id: group.category.replaceAll('/', '-')
  }))
  .sort((a, b) => position(a.category) - position(b.category));
