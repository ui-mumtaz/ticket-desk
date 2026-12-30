// node check-borders.mjs   core and shared must not import a feature, and a feature must not import another one
import { readFileSync, readdirSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = process.argv[2] ?? 'src/app';
let wrong = 0, files = 0;
for (const entry of readdirSync(root, { recursive: true })) {
  const file = entry.replaceAll('\\', '/');
  if (!/^(core|shared|features)\/.*\.ts$/.test(file)) continue;
  files++;
  const own = file.startsWith('features/') ? file.split('/').slice(0, 2).join('/') : file.split('/')[0];
  for (const [, path] of readFileSync(join(root, file), 'utf8').matchAll(/from '(\.[^']+)'/g)) {
    const target = relative(root, join(root, file, '..', path)).replaceAll('\\', '/');
    const bad = own === 'core' ? /^(shared|features)\// : own === 'shared' ? /^features\// : new RegExp(`^features/(?!${own.split('/')[1]}/)`);
    if (bad.test(target)) { wrong++; console.log(`NOT ALLOWED  ${file}  imports  ${target}`); }
  }
}
console.log(`${files} files checked, ${wrong} wrong imports`);
process.exit(wrong ? 1 : 0);
