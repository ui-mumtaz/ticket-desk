// Builds the online demo into site/: node tools/build-demo.mjs
import { execSync } from 'node:child_process';
import { copyFileSync, cpSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..'), site = join(root, 'site');
execSync('npx ng build --configuration demo', { cwd: root, stdio: 'inherit' });
rmSync(site, { recursive: true, force: true });
cpSync(join(root, 'dist/demo/browser'), site, { recursive: true });
const answers = readFileSync(join(root, 'api/answers.mjs'), 'utf8').replace(/^export /gm, '');
writeFileSync(join(site, 'worker.js'), answers + '\n' + readFileSync(join(root, 'demo/worker.js'), 'utf8'));
copyFileSync(join(site, 'index.html'), join(site, '404.html'));   // GitHub Pages shows this file for the routes of Angular
writeFileSync(join(site, '.nojekyll'), '');
