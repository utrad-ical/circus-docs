import type { ReactNode } from 'react';
import { Link } from 'waku';
import ScreenshotCarousel from '../components/ScreenshotCarousel.tsx';
import {
  BookIcon,
  ChevronIcon,
  CodeIcon,
  ExternalIcon,
  ServerIcon
} from '../components/icons.tsx';
import {
  CsIllustration,
  DbIllustration,
  RsIllustration
} from '../components/illustrations/illustrations.tsx';
import editor from '../../docs/users/editor.webp';
import paint from '../../docs/users/paint.webp';
import feedback from '../../docs/users/feedback.webp';
import series from '../../docs/users/series.webp';
import styles from './index.module.css';

const guides = [
  { title: 'User Guide', icon: BookIcon, path: '/docs/users/data-structure' },
  {
    title: 'Administrator Guide',
    icon: ServerIcon,
    path: '/docs/admin/installation'
  },
  { title: 'Developer Guide', icon: CodeIcon, path: '/docs/dev' }
];

const screenshots = [
  {
    src: editor,
    title: 'Case Editor',
    alt: 'A marked branch point in four planes of a chest CT scan'
  },
  {
    src: feedback,
    title: 'CAD Review',
    alt: 'Two CAD findings with controls to record a reader’s assessment'
  },
  {
    src: series,
    title: 'Series Detail',
    alt: 'A chest CT slice and its acquisition parameters'
  }
];

const Feature = (props: {
  title: string;
  illustration: ReactNode;
  screenshot: [src: string, width: number, height: number];
  alt: string;
  caption: string;
  children: ReactNode;
}) => {
  const { title, illustration, screenshot, alt, caption, children } = props;
  const [src, width, height] = screenshot;
  return (
    <section className={styles.feature}>
      <div>
        {illustration}
        <h2>{title}</h2>
        {children}
      </div>
      <figure>
        <a href={src}>
          <img
            src={src}
            width={width}
            height={height}
            alt={alt}
            loading="lazy"
          />
        </a>
        <figcaption>{caption}</figcaption>
      </figure>
    </section>
  );
};

const HomePage = () => (
  <main className={styles.home}>
    <title>CIRCUS – Computer-aided diagnosis research</title>
    <meta
      name="description"
      content="CIRCUS is an open-source platform for annotating medical images, running CAD algorithms and reviewing their results in a web browser."
    />
    <header className={styles.hero}>
      <div className={styles.intro}>
        <div>
          <h1>
            <img
              className={styles.logo}
              src="/img/circus-main-logo.svg"
              alt="CIRCUS"
              width="485"
              height="375"
            />
            An open-source platform for computer-aided diagnosis research
          </h1>
          <div className={styles.versions}>
            <span>2.0 Alpha</span>
            <a href="https://circus-project.net">
              1.x documentation <ExternalIcon size={16} />
            </a>
          </div>
        </div>
        <ScreenshotCarousel slides={screenshots} />
      </div>
      <nav className={styles.guides} aria-label="Documentation">
        {guides.map(({ title, path, icon: Icon }) => (
          <Link key={path} to={path}>
            <Icon size={26} />
            {title}
            <ChevronIcon />
          </Link>
        ))}
      </nav>
    </header>

    <div className={styles.features}>
      <Feature
        title="CIRCUS DB"
        illustration={<DbIllustration />}
        screenshot={[paint, 1125, 495]}
        alt="A red voxel label follows a blood vessel in the case editor."
        caption="A reader traces a vessel in red and marks a branch point in yellow."
      >
        <p>
          Researchers use CIRCUS DB to build annotated datasets from DICOM
          images. In a single case, you can group several series, measure
          findings, paint 3D regions and record clinical data.
        </p>
        <p>
          Each save creates a revision. You can revisit earlier annotations and
          export the images and labels together for training or testing.
        </p>
      </Feature>
      <Feature
        title="CIRCUS CS"
        illustration={<CsIllustration />}
        screenshot={[feedback, 1371, 939]}
        alt="The CAD review screen shows two candidate branch points with Accept, Reject and Uncertain options."
        caption="A reader accepts one CAD finding and marks the other as uncertain."
      >
        <p>
          CIRCUS CS runs computer-aided detection and diagnosis (CAD) algorithms
          on the same image collection. Each plug-in packages an algorithm in a
          Docker image. Jobs can run on the CIRCUS server or on separate
          machines.
        </p>
        <p>
          Readers review the results in their browsers, record individual
          assessments and compare them to reach a consensus.
        </p>
      </Feature>
      <Feature
        title="CIRCUS RS"
        illustration={<RsIllustration />}
        screenshot={[series, 1650, 1086]}
        alt="Series Detail with a chest CT slice and its acquisition parameters."
        caption="The original DICOM series and its acquisition parameters in Series Detail."
      >
        <p>
          CIRCUS RS provides the image server and browser-based viewer used by
          both applications. You can scroll through a series, adjust the
          contrast and inspect a 3D volume from different angles.
        </p>
        <p>
          Developers can also use the TypeScript viewer in their own web
          applications.
        </p>
      </Feature>
    </div>
  </main>
);

export default HomePage;

export const getConfig = async () => ({ render: 'static' }) as const;
