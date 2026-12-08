import assert from 'node:assert/strict';
import * as fs from 'node:fs';
import { test } from 'node:test';
import { stringify } from 'yaml';
// @ts-ignore Existing validators are executable ESM scripts, not typed modules.
import { evidenceView, verifyReadAuthority } from '../../scripts/step56-historical-sources.mjs';

const ledger = JSON.parse(fs.readFileSync('scripts/step56-orders-read-evidence.json', 'utf8'));
const openapi = 'contracts/http/openapi.yaml';
const migration = 'database/migrations/0065_admin_orders_read.sql';
const controller = 'src/modules/orders/presentation/admin-orders.controller.ts';

function withFiles(entries: Record<string, string>) {
  const paths = Object.keys(entries);
  return {
    readFileSync(path: string) { assert.ok(Object.hasOwn(entries, path), path); return entries[path]; },
    readdirSync(dir: string, options?: { withFileTypes?: boolean }) {
      const names = new Map<string, boolean>();
      for (const path of paths.filter((p) => p.startsWith(dir + '/'))) {
        const [name, next] = path.slice(dir.length + 1).split('/');
        names.set(name, next !== undefined);
      }
      return [...names].map(([name, isDir]) => options?.withFileTypes ? { name, isDirectory: () => isDir } : name);
    },
  };
}

const getPaths = ['/admin/orders', '/admin/orders/{id}', '/admin/orders/{id}/timeline', '/admin/orders/{id}/allowed-actions'];
function fixture(options: { staff?: string; permission?: string; write?: string; other?: string; apiPermission?: string } = {}) {
  const readContracts = Object.fromEntries(getPaths.map((path, i) => [path, { get: {
    operationId: `read${i}`, security: [{ adminSession: [] }], 'x-eqcofe': { permission: options.apiPermission ?? 'orders.view' },
  } }]));
  const source = `
      ${options.staff ?? '@StaffOnly()'} @Permissions('${options.permission ?? 'orders.view'}')
      @Controller('admin/orders')
      class Orders {
        @Get() list() {}
        @Get(':id') detail() {}
        @Get(':id/timeline') timeline() {}
        @Get(':id/allowed-actions') actions() {}
        ${options.write ?? ''}
      }`;
  return withFiles({
    [openapi]: stringify({ paths: readContracts }),
    'contracts/http/step49-pos-a9.yaml': 'paths: {}',
    [controller]: source,
    ...(options.other ? { 'src/modules/other/presentation/new.controller.ts': options.other } : {}),
  });
}

const historic = withFiles({
  [openapi]: stringify({ paths: Object.fromEntries(getPaths.map((path, i) => [path, { get: { operationId: `read${i}` } }])) }),
  'contracts/http/step49-pos-a9.yaml': 'paths: {}',
});

test('accepts precisely four staff-only orders.view reads', () => verifyReadAuthority(fixture(), historic));
test('rejects a public controller, a missing staff guard, and a wrong permission', () => {
  for (const change of [{ staff: '@StaffOnly() @Public()' }, { staff: '' }, { permission: 'orders.edit' }]) {
    assert.throws(() => verifyReadAuthority(fixture(change), historic), /staff-only runtime authority/);
  }
  assert.throws(() => verifyReadAuthority(fixture({ apiPermission: 'orders.edit' }), historic), /OpenAPI authority/);
});
test('rejects each unapproved admin order command even with a renamed route parameter', () => {
  for (const command of ['cancel', 'complete', 'confirm']) {
    assert.throws(() => verifyReadAuthority(fixture({ write: `@Post(':orderId/${command}') command() {}` }), historic),
      /unrelated runtime route changed|admin order write route present/);
  }
});
test('rejects unrelated live controller additions', () => {
  assert.throws(() => verifyReadAuthority(fixture({ other: "@Controller('other') class Other { @Get() list() {} }" }), historic), /unrelated runtime/);
});
test('rejects a wrong baseline, a partial live set and altered evidence bytes', () => {
  assert.throws(() => evidenceView(fs, { ...ledger, baseline: '0'.repeat(40) }), /wrong historical baseline/);
  const hasMigration = fs.existsSync(migration);
  const partial = { ...fs, existsSync: (path: fs.PathLike) => path === migration ? !hasMigration : fs.existsSync(path),
    readFileSync: (path: fs.PathOrFileDescriptor, encoding: BufferEncoding) => path === migration
      ? 'unexpected migration' : fs.readFileSync(path, encoding) };
  assert.throws(() => evidenceView(partial), /unattested bytes|partial evidence set/);
  const altered = { ...fs, readFileSync: (path: fs.PathOrFileDescriptor, encoding: BufferEncoding) =>
    fs.readFileSync(path, encoding) + (path === openapi ? '\n# changed\n' : '') };
  assert.throws(() => evidenceView(altered), /unattested bytes/);
});
