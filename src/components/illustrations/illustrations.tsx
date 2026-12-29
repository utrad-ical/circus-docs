import type { ReactNode } from 'react';
import styles from './illustrations.module.css';

type Step = { label: string; drawing: ReactNode };

const Illustration = (props: { steps: [Step, Step, Step] }) => (
  <svg
    className={styles.illustration}
    viewBox="-6 0 432 146"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    role="img"
    aria-label={props.steps.map(step => step.label).join(' → ')}
  >
    {props.steps.map(({ label, drawing }, index) => (
      <g key={label} transform={`translate(${62 + 148 * index} 59)`}>
        {drawing}
        <text y="78">{label}</text>
        {index < 2 && (
          <path className={styles.arrow} d="M62 0h24m-7-7 7 7-7 7" />
        )}
      </g>
    ))}
  </svg>
);

// The same axial CT section appears in the annotation and CAD examples.
const Chest = () => (
  <g stroke="none">
    <ellipse rx="39" ry="31" fill="#c4d5db" />
    <ellipse rx="35" ry="28" fill="#91aab4" />
    <path
      fill="#273c49"
      d="M-7-14C-4-21-16-26-24-17S-36 8-27 18Q-20 25-10 18C-4 14-13 3-7-14ZM6-14C5-23 16-25 24-16S36 10 26 18Q15 26 10 19C6 14 22 7 13-2Z"
    />
    <path
      stroke="#90b2bd"
      d="M-5-5-17-2-24-8M-17-2-20 8l-6 3M-20 8l3 6M8-6l10 3 6-5M18-3l5 9-3 7M23 6l5 2"
    />
    <ellipse cx="3" cy="3" rx="10" ry="12" fill="#cfdee3" />
    <circle cy="20" r="5" fill="white" />
    <path
      stroke="white"
      strokeWidth="3"
      d="M-31-16l4-4M31-16l-4-4M-32 14l4 5M32 14l-4 5M0 23v4"
    />
  </g>
);

const ScanStack = () => (
  <>
    <rect
      className={styles.tint}
      x="-35"
      y="-47"
      width="87"
      height="78"
      rx="3"
    />
    <rect
      className={styles.paper}
      x="-43"
      y="-39"
      width="87"
      height="78"
      rx="3"
    />
    <rect
      className={styles.screen}
      x="-51"
      y="-31"
      width="87"
      height="78"
      rx="3"
    />
    <g transform="translate(-7 8)">
      <Chest />
    </g>
  </>
);

const Annotation = () => (
  <>
    <rect
      className={styles.screen}
      x="-51"
      y="-39"
      width="96"
      height="82"
      rx="3"
    />
    <Chest />
    <path
      d="M-6-14C-3-21-16-28-25-18S-38 8-28 19Q-19 27-9 19C-3 14-12 3-6-14Z"
      fill="#ffca3655"
      stroke="#ffce3a"
      strokeWidth="2.5"
    />
    <g transform="translate(-6 -13) rotate(54)">
      <path className={styles.paper} d="M0 0-7-16v-42h14v42Z" />
      <path fill="#ffce3a" d="M-7-16v-37H7v37Z" />
      <path d="M-3-7h6M0-16v-37" />
    </g>
  </>
);

const Dataset = () => (
  <>
    <path className={styles.tint} d="M-48-28v56a36 14 0 0 0 72 0v-56" />
    <ellipse className={styles.paper} cx="-12" cy="-28" rx="36" ry="14" />
    <path d="M-48-9a36 14 0 0 0 72 0M-48 10a36 14 0 0 0 72 0" />
    <rect
      className={styles.paper}
      x="-6"
      y="-15"
      width="55"
      height="62"
      rx="3"
    />
    <path className={styles.arrow} d="m2 0 4 4 7-8M2 16l4 4 7-8M2 32l4 4 7-8" />
    <path d="M20 1h20M20 17h15M20 33h18" />
  </>
);

export const DbIllustration = () => (
  <Illustration
    steps={[
      { label: 'DICOM series', drawing: <ScanStack /> },
      { label: 'Annotation', drawing: <Annotation /> },
      { label: 'Dataset', drawing: <Dataset /> }
    ]}
  />
);

const CadPlugin = () => (
  <>
    {[-24, -12, 0, 12, 24].map(x => (
      <path key={x} d={`M${x}-46v10M${x} 36v10M-46 ${x}h10M36 ${x}h10`} />
    ))}
    <rect
      className={styles.tint}
      x="-37"
      y="-37"
      width="74"
      height="74"
      rx="5"
    />
    <rect
      className={styles.paper}
      x="-28"
      y="-28"
      width="56"
      height="56"
      rx="2"
    />
    <text className={styles.chip} y="7">
      CAD
    </text>
  </>
);

const Review = () => (
  <>
    <rect
      className={styles.screen}
      x="-48"
      y="-44"
      width="96"
      height="78"
      rx="3"
    />
    <g transform="translate(0 -5)">
      <Chest />
      <g stroke="#ff66b3" strokeWidth="3">
        <circle cx="-17" cy="-2" r="8" />
        <circle cx="23" cy="6" r="7" />
      </g>
    </g>
    <rect
      x="-42"
      y="27"
      width="40"
      height="23"
      rx="2"
      fill="var(--theme)"
      stroke="white"
    />
    <path d="m-29 38 5 5 10-10" stroke="white" strokeWidth="3" />
    <rect className={styles.paper} x="3" y="27" width="40" height="23" rx="2" />
    <path d="m18 33 10 10m0-10-10 10" />
  </>
);

export const CsIllustration = () => (
  <Illustration
    steps={[
      { label: 'DICOM series', drawing: <ScanStack /> },
      { label: 'CAD plug-in', drawing: <CadPlugin /> },
      { label: 'Reader feedback', drawing: <Review /> }
    ]}
  />
);

const ImageServer = () => (
  <>
    {[-38, -10, 18].map(y => (
      <g key={y} transform={`translate(0 ${y})`}>
        <rect className={styles.paper} x="-45" width="90" height="23" rx="3" />
        <circle cx="-32" cy="11.5" r="4" stroke="none" fill="var(--link)" />
        <path d="M-21 11.5h19M22 8v7m5-7v7m5-7v7" />
      </g>
    ))}
  </>
);

const Volume = () => (
  <>
    {[25, 14, 3, -8, -19].map(y => (
      <g key={y} transform={`translate(0 ${y}) matrix(.76 .38 -.76 .38 0 0)`}>
        <rect
          className={styles.screen}
          x="-36"
          y="-30"
          width="72"
          height="60"
        />
        <g transform="scale(.82 .87)">
          <Chest />
        </g>
      </g>
    ))}
    <path fill="#25c2a066" stroke="var(--link)" d="M-30-47 30-28V46L-30 27Z" />
  </>
);

const Viewer = () => (
  <>
    <rect
      className={styles.screen}
      x="-55"
      y="-44"
      width="110"
      height="88"
      rx="3"
    />
    <path className={styles.tint} d="M-55-30v-11q0-3 3-3H52q3 0 3 3v11Z" />
    <path d="M-47-37h.1m7 0h.1m7 0h.1" strokeWidth="3" />
    <g transform="translate(-20 7) scale(.8)">
      <Chest />
    </g>
    <path stroke="#c4d5db" d="M16-30v74m0-37h39" />
    <path
      stroke="#91aab4"
      strokeWidth="3"
      d="M28 0c-7-6-4-22 3-22s3 22-3 22Zm14 0c7-6 4-22-3-22s-3 22 3 22Zm-15 32c-6-11 4-23 11-16s8 19 3 19Z"
    />
    <path
      stroke="#43e6c1"
      strokeWidth="1.5"
      d="M-54 6H15M-33-29v72M17-13h37M31-29V6M17 24h37M31 8v35"
    />
  </>
);

export const RsIllustration = () => (
  <Illustration
    steps={[
      { label: 'Image server', drawing: <ImageServer /> },
      { label: '3D volume', drawing: <Volume /> },
      { label: 'Viewer', drawing: <Viewer /> }
    ]}
  />
);
