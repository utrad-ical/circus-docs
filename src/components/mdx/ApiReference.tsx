import { Children, isValidElement, type ReactNode } from 'react';
import { apiGroups, type RouteDef } from '../../utils/apiData.ts';
import { ReferenceEntry, ReferenceNav } from './Reference.tsx';
import ApiSchema from './ApiSchema.tsx';
import { H2 } from './Heading.tsx';
import PathWithParams from './PathWithParams.tsx';
import styles from './Api.module.css';

type ExampleProps = { route: string; children: ReactNode };

export const ApiExample = ({ children }: ExampleProps) => <>{children}</>;

const Access = ({ route }: { route: RouteDef }) => {
  const requirements = [
    ['Global', route.requiredGlobalPrivilege],
    ['Project', route.requiredProjectPrivilege],
    ['Plug-in', route.requiredPluginPrivilege]
  ] as const;
  return (
    <div className={styles.access}>
      {route.noAuthentication ? 'No authentication required' : 'Bearer token'}
      {requirements.map(
        ([scope, permission]) =>
          permission && (
            <span key={scope}>
              {scope} <code>{[permission].flat().join(', ')}</code>
            </span>
          )
      )}
      {route.requiredSeriesDomainCheck && (
        <span>Access to all input domains</span>
      )}
    </div>
  );
};

const Route = ({
  route,
  example
}: {
  route: RouteDef;
  example?: ReactNode;
}) => {
  const path = route.path.replace('{.+}', '');
  const id = route.verb + path.replaceAll(':', '').replaceAll('/', '-');
  const {
    pathParams,
    query,
    expectedContentType,
    request,
    responseStatus,
    responseContentTypes,
    response
  } = route;
  return (
    <ReferenceEntry
      id={id}
      badge={route.verb.toUpperCase()}
      signature={<PathWithParams path={'/api' + path} />}
      description={route.description}
      meta={<Access route={route} />}
    >
      {pathParams && (
        <>
          <h4>Path parameters</h4>
          <ApiSchema schema={pathParams} input />
        </>
      )}
      {query && (
        <>
          <h4>Query parameters</h4>
          <ApiSchema schema={query} input />
        </>
      )}
      {expectedContentType && (
        <>
          <h4>
            Request body <code>{expectedContentType}</code>
          </h4>
          {request && <ApiSchema schema={request} input />}
        </>
      )}
      <h4>
        Response <span className={styles.status}>{responseStatus}</span>
        {responseContentTypes.map(t => (
          <code key={t}>{t}</code>
        ))}
        {!responseContentTypes.length && (
          <span className={styles.optional}>No body</span>
        )}
      </h4>
      {response && <ApiSchema schema={response} />}
      {example}
    </ReferenceEntry>
  );
};

const routeKey = (route: RouteDef) =>
  `${route.verb.toUpperCase()} ${route.path}`;

const ApiReference = ({ children }: { children?: ReactNode }) => {
  const examples = new Map<string, ReactNode>();
  for (const example of Children.toArray(children)) {
    if (!isValidElement<ExampleProps>(example) || example.type !== ApiExample)
      continue;
    const { route } = example.props;
    if (!apiGroups.some(group => group.routes.some(r => routeKey(r) === route)))
      throw new Error(`Unknown API example route: ${route}`);
    examples.set(route, example);
  }

  return (
    <>
      <ReferenceNav label="API sections" groups={apiGroups} />
      {apiGroups.map(group => (
        <section key={group.id}>
          <H2 id={group.id}>{group.name}</H2>
          {group.description && <p>{group.description}</p>}
          {group.routes.map(route => (
            <Route
              key={routeKey(route)}
              route={route}
              example={examples.get(routeKey(route))}
            />
          ))}
        </section>
      ))}
    </>
  );
};

export default ApiReference;
