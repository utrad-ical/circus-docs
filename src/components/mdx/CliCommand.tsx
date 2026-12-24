import { Children, cloneElement, isValidElement, type ReactNode } from 'react';
import { H3 } from './Heading.tsx';
import styles from './CliCommand.module.css';

type CliCommandProps = {
  args?: string;
  children: ReactNode;
};

/** Keep the Markdown heading's anchor and table of contents entry free of arguments. */
const CliCommand = ({ args, children }: CliCommandProps) => (
  <section className={styles.command}>
    {Children.map(children, child => {
      if (!isValidElement<{ children?: ReactNode }>(child) || child.type !== H3)
        return child;
      return cloneElement(
        child,
        {},
        <>
          {child.props.children}
          {args && <span className={styles.args}> {args}</span>}
        </>
      );
    })}
  </section>
);

export default CliCommand;
