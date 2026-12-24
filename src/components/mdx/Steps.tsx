import { Children, isValidElement, type ReactNode } from 'react';
import { H3 } from './Heading.tsx';
import styles from './Steps.module.css';

/** Each top-level Markdown `###` heading starts a new step. */
export const Steps = (props: { children: ReactNode }) => {
  const intro: ReactNode[] = [];
  const steps: ReactNode[][] = [];
  let current = intro;
  for (const child of Children.toArray(props.children)) {
    if (isValidElement(child) && (child.type === H3 || child.type === 'h3')) {
      current = [];
      steps.push(current);
    }
    current.push(child);
  }

  return (
    <>
      {intro}
      {steps.length > 0 && (
        <ol className={styles.steps}>
          {steps.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>
      )}
    </>
  );
};
