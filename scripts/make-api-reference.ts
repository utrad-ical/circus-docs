import { existsSync } from 'node:fs';
import * as fs from 'node:fs/promises';
import * as path from 'node:path';

// The source release and the version shown on the API reference page.
const ref = '2.0.0-alpha.7';
const root = path.join(import.meta.dirname, '..');
const outFile = path.join(root, 'src/generated/api-data.json');
const localFile = path.resolve(
  root,
  '../circus-project/packages/circus-api/api-reference.json'
);
const releaseUrl = `https://github.com/utrad-ical/circus/releases/download/${ref}/api-reference.json`;

const source =
  process.env.CIRCUS_API_REFERENCE ||
  (existsSync(localFile) ? localFile : undefined);

if (!source && process.argv.includes('--if-missing') && existsSync(outFile))
  process.exit(0);

const download = async () => {
  const res = await fetch(releaseUrl);
  if (!res.ok)
    throw new Error(
      `Cannot download ${releaseUrl} (HTTP ${res.status}). Set CIRCUS_API_REFERENCE to a local api-reference.json file.`
    );
  return res.text();
};

const json = source ? await fs.readFile(source, 'utf8') : await download();
const groups = JSON.parse(json);
if (
  !Array.isArray(groups) ||
  !groups.length ||
  !groups.every(group =>
    group.routes?.every(
      (route: { responseStatus?: number }) => route.responseStatus
    )
  )
)
  throw new Error('Expected the public CIRCUS v2 API reference.');

await fs.mkdir(path.dirname(outFile), { recursive: true });
await fs.writeFile(
  outFile,
  JSON.stringify({ version: source ? null : ref, groups })
);
console.log(`Read ${groups.length} API groups from ${source ?? releaseUrl}`);
