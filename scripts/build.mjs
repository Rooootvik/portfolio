import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const source = fileURLToPath(new URL('../site/', import.meta.url));
const target = fileURLToPath(new URL('../dist/', import.meta.url));
await rm(target, { recursive: true, force: true });
await mkdir(target, { recursive: true });
await cp(source, target, { recursive: true });
await writeFile(new URL('../dist/.nojekyll', import.meta.url), '');
console.log('Built static portfolio in dist/');
