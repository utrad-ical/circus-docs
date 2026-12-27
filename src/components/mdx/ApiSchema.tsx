import type { ReactNode } from 'react';
import type { Schema } from '../../utils/apiData.ts';
import styles from './Api.module.css';

const variants = (s: Schema) => s.oneOf ?? s.anyOf;

const typeLabel = (s: Schema): string => {
  if (s.const !== undefined) return JSON.stringify(s.const);
  if (s.enum) return s.enum.map(v => JSON.stringify(v)).join(' | ');
  if (Array.isArray(s.type)) return s.type.join(' | ');
  const options = variants(s);
  if (options) {
    const names = [...new Set(options.map(typeLabel))];
    return names.length === 1
      ? `${names[0]} (${options.length} variants)`
      : names.join(' | ');
  }
  if (s.prefixItems) {
    const types = s.prefixItems.map(typeLabel);
    return types.every(t => t === 'unspecified')
      ? `tuple of ${types.length} (unspecified)`
      : `[${types.join(', ')}]`;
  }
  if (s.items) {
    const item = typeLabel(s.items);
    return item.includes(' | ') ? `(${item})[]` : `${item}[]`;
  }
  return s.type ?? 'unspecified';
};

const constraints = (s: Schema) => {
  const parts = [];
  if (s.default !== undefined)
    parts.push(`Default ${JSON.stringify(s.default)}`);
  if (s.format) parts.push(s.format);
  if (s.minimum !== undefined && s.minimum !== Number.MIN_SAFE_INTEGER)
    parts.push(`≥ ${s.minimum}`);
  if (s.exclusiveMinimum !== undefined) parts.push(`> ${s.exclusiveMinimum}`);
  if (s.maximum !== undefined && s.maximum !== Number.MAX_SAFE_INTEGER)
    parts.push(`≤ ${s.maximum}`);
  if (s.minLength !== undefined) parts.push(`Min length ${s.minLength}`);
  if (s.maxLength !== undefined) parts.push(`Max length ${s.maxLength}`);
  if (!s.prefixItems) {
    if (s.minItems !== undefined) parts.push(`Min items ${s.minItems}`);
    if (s.maxItems !== undefined) parts.push(`Max items ${s.maxItems}`);
  }
  return parts.join(' · ');
};

const Description = ({ schema }: { schema: Schema }) => {
  const limits = constraints(schema);
  return (
    <>
      {schema.description && (
        <div>
          {schema.description
            .split('`')
            .map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part))}
        </div>
      )}
      {limits && <div className={styles.limits}>{limits}</div>}
      {schema.pattern && (
        <details className={styles.pattern}>
          <summary>Pattern</summary>
          <code>{schema.pattern}</code>
        </details>
      )}
    </>
  );
};

const variantName = (s: Schema) => {
  const tag = s.properties?.type;
  if (tag?.const || tag?.enum) return typeLabel(tag);
  return Object.keys(s.properties ?? {}).join(', ') || typeLabel(s);
};

type Props = { schema: Schema; input?: boolean };

// Expand only structured values. For arrays, show the fields of one item.
const childrenOf = (schema: Schema, input: boolean): ReactNode => {
  if (schema.items) {
    const children = childrenOf(schema.items, input);
    return children ||
      schema.items.description ||
      schema.items.pattern ||
      constraints(schema.items) ? (
      <>
        <Description schema={schema.items} />
        {children}
      </>
    ) : null;
  }
  const options = variants(schema)?.filter(
    option =>
      option.properties ||
      option.description ||
      option.pattern ||
      constraints(option)
  );
  if (options?.length === 1) {
    const option = options[0];
    return (
      <>
        {option.properties && (
          <div className={styles.limits}>For an object value</div>
        )}
        <Description schema={option} />
        {childrenOf(option, input)}
      </>
    );
  }
  if (options?.length) {
    return (
      <>
        <div className={styles.limits}>
          {schema.oneOf ? 'Exactly one of' : 'Any of'}
        </div>
        {options.map((option, i) => (
          <details key={i} className={styles.variant}>
            <summary>{variantName(option)}</summary>
            <Description schema={option} />
            {childrenOf(option, input)}
          </details>
        ))}
      </>
    );
  }

  const fields = Object.entries(schema.properties ?? {});
  if (
    typeof schema.additionalProperties === 'object' &&
    Object.keys(schema.additionalProperties).length
  )
    fields.push(['[key]', schema.additionalProperties]);
  if (!fields.length) return null;
  return (
    <div>
      {fields.map(([name, field]) => {
        const required = schema.required?.includes(name);
        const children = childrenOf(field, input);
        return (
          <div key={name} className={styles.field}>
            <div className={styles.signature}>
              <strong>{name}</strong>
              <span className={styles.type}>{typeLabel(field)}</span>
              {input && required && (
                <span className={styles.required}>Required</span>
              )}
              {!input && !required && name !== '[key]' && (
                <span className={styles.optional}>Optional</span>
              )}
            </div>
            <Description schema={field} />
            {children && (
              <details className={styles.nested}>
                <summary>{field.items ? 'Item details' : 'Details'}</summary>
                {children}
              </details>
            )}
          </div>
        );
      })}
    </div>
  );
};

const ApiSchema = ({ schema, input = false }: Props) => (
  <>
    {schema.type !== 'object' && (
      <div className={styles.type}>{typeLabel(schema)}</div>
    )}
    <Description schema={schema} />
    {childrenOf(schema, input)}
  </>
);

export default ApiSchema;
