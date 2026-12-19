/**
 * Runs before `bun lint --no-script` in the lint scripts. `bun lint` became a
 * built-in in Bun 1.5.0. Older Bun treats it as `bun run lint`, so the `lint`
 * script calls itself without end. This exits instead when the running Bun is
 * older than devEngines.packageManager.version in package.json.
 */
import { semver } from 'bun';
import { readFileSync } from 'node:fs';

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const required = pkg.devEngines.packageManager.version;

if (!semver.satisfies(process.versions.bun, required)) {
  console.error(`This script needs Bun ${required}, but Bun ${process.versions.bun} is running. Run \`bun upgrade\`.`);
  process.exit(1);
}
