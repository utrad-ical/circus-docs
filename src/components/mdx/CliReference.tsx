import { Children, isValidElement, type ReactNode } from 'react';
import { H2 } from './Heading.tsx';
import CommandControls from './CommandControls.tsx';
import { ReferenceEntry, ReferenceNav } from './Reference.tsx';
import styles from './CliCommand.module.css';

type OptionsProps = { name: string; children: ReactNode };
type CommandProps = {
  name: string;
  args?: string;
  description: string;
  shared?: string;
  children: ReactNode;
};

export const SharedOptions = ({ children }: OptionsProps) => <>{children}</>;
export const Command = ({ children }: CommandProps) => <>{children}</>;

/** Resolve shared option blocks once at build time, next to each command that uses them. */
export const CliReference = ({ children }: { children: ReactNode }) => {
  const groups: { id: string; name: string }[] = [];
  const options = new Map<string, ReactNode>();
  const entries = Children.toArray(children).map(child => {
    if (isValidElement<OptionsProps>(child) && child.type === SharedOptions) {
      options.set(child.props.name, child.props.children);
      return null;
    }
    if (
      isValidElement<{ id: string; children: string }>(child) &&
      child.type === H2
    )
      groups.push({ id: child.props.id, name: child.props.children });
    if (!isValidElement<CommandProps>(child) || child.type !== Command)
      return child;

    const { name, args, description, shared, children: body } = child.props;
    const id = `circus-cli-${name.replaceAll(' ', '-')}`;
    return (
      <ReferenceEntry
        key={id}
        id={id}
        signature={
          <>
            <strong className={styles.name}>{name}</strong>
            {args && <span className={styles.args}> {args}</span>}
          </>
        }
        description={description}
        meta={<code>circus-cli {name}</code>}
      >
        <div className={styles.options}>
          {body}
          {shared && <h4>Shared options</h4>}
          {shared?.split(' ').map(key => {
            if (!options.has(key))
              throw new Error(`Unknown shared options for ${name}: ${key}`);
            return <div key={key}>{options.get(key)}</div>;
          })}
        </div>
      </ReferenceEntry>
    );
  });

  return (
    <div className={styles.reference}>
      <div className={styles.toolbar}>
        <ReferenceNav label="Command groups" groups={groups} />
        <CommandControls />
      </div>
      {entries}
    </div>
  );
};
