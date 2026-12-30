// The status page checks each app by loading a small picture from it. The security header must allow
// that. Before, it blocked every check and the page showed only failures.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { APPS } from '../src/lib/apps.ts';

const headers = readFileSync(new URL('../public/.htaccess', import.meta.url), 'utf8');
const allowed = headers.match(/img-src ([^;]+);/)?.[1].split(' ') ?? [];
for (const app of APPS.filter((one) => one.check)) {
  assert.ok(allowed.includes(new URL(app.check, app.url).origin), `${app.name}: the security header blocks its status check`);
}
console.log('status checks: ok');
