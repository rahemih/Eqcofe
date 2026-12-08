import { createHash } from 'node:crypto';
import * as fs from 'node:fs';
import { adminEvidence, openapiOperations, runtimeRoutes, routeShape } from './step56-admin-sources.mjs';

const ledger = JSON.parse(fs.readFileSync(new URL('./step56-orders-read-evidence.json', import.meta.url), 'utf8'));
const targets = ['GET /admin/orders', 'GET /admin/orders/{id}', 'GET /admin/orders/{id}/allowed-actions', 'GET /admin/orders/{id}/timeline'];
const writes = ['confirm', 'cancel', 'complete'].map((action) => `POST /admin/orders/{}/${action}`);
const controller = 'src/modules/orders/presentation/admin-orders.controller.ts';
const expectedFiles = [
  'contracts/http/openapi.yaml',
  'database/migrations/0065_admin_orders_read.sql',
  'src/modules/orders/application/admin-order-read.service.ts',
  'src/modules/orders/orders.module.ts',
  controller,
];
const sha = (content) => content === null ? null : createHash('sha256').update(content).digest('hex');
const must = (ok, reason) => { if (!ok) throw new Error(`Step56 order-read evidence: ${reason}`); };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const ordered = (values) => [...values].sort();
const isTarget = (record) => targets.includes(record.key);

export function verifyReadAuthority(raw, historic) {
  const priorRoutes = runtimeRoutes(historic);
  const routes = runtimeRoutes(raw);
  const priorApi = openapiOperations(historic);
  const api = openapiOperations(raw);
  must(same(priorRoutes, routes.filter((r) => !isTarget(r))), 'unrelated runtime route changed');
  must(same(priorApi.filter((r) => !isTarget(r)), api.filter((r) => !isTarget(r))), 'unrelated API operation changed');
  const removed = priorApi.filter(isTarget);
  const effective = routes.filter(isTarget);
  const declared = api.filter(isTarget);
  must(same(ordered(removed.map((r) => r.key)), targets), 'historical read contracts missing');
  must(same(ordered(effective.map((r) => r.key)), targets), 'runtime read set mismatch');
  must(same(ordered(declared.map((r) => r.key)), targets), 'contract read set mismatch');
  must(!routes.some((r) => writes.includes(routeShape(r.key))), 'admin order write route present');
  must(effective.every((r) => r.source === controller && r.staffOnly && !r.public && same(r.permissions, ['orders.view'])), 'staff-only runtime authority mismatch');
  must(declared.every((r) => same(r.security, [{ adminSession: [] }]) && r.extensions.permission === 'orders.view'), 'OpenAPI authority mismatch');
  const oldAdmin = adminEvidence(historic);
  const newAdmin = adminEvidence(raw);
  must(same(oldAdmin.filter((r) => !isTarget(r)), newAdmin.filter((r) => !isTarget(r))), 'unrelated merged admin evidence changed');
}

export function evidenceView(raw = fs, attestation = ledger) {
  must(attestation.version === 1 && attestation.baseline === 'e98f5da54222c52df2b9fa96b8926c4f7229b8cc' &&
    attestation.candidateEvidence === 'c60fbc9ccdea5fe16c0917df9036fa1b0b90535a' &&
    same(ordered(Object.keys(attestation.files)), expectedFiles), 'wrong historical baseline or inventory');
  const snapshots = new Map();
  let active;
  for (const [path, entry] of Object.entries(attestation.files)) {
    const data = raw.existsSync(path) ? raw.readFileSync(path, 'utf8').replaceAll('\r\n', '\n') : null;
    const digest = sha(data);
    must(digest === entry.historical || digest === entry.live, `unattested bytes: ${path}`);
    const changed = digest === entry.live;
    must(active === undefined || active === changed, `partial evidence set: ${path}`);
    active = changed;
    if (!active) continue;
    if (entry.historical === null) {
      snapshots.set(path, null);
      continue;
    }
    const lines = data.match(/[^\n]*\n|[^\n]+$/g) ?? [];
    let last = lines.length;
    for (const [start, stop, replacement] of [...entry.restore].reverse()) {
      must(Number.isSafeInteger(start) && Number.isSafeInteger(stop) && start >= 0 && start <= stop &&
        stop <= last && typeof replacement === 'string', `invalid restoration: ${path}`);
      lines.splice(start, stop - start, replacement);
      last = start;
    }
    const historical = lines.join('');
    must(sha(historical) === entry.historical, `restored historical digest mismatch: ${path}`);
    snapshots.set(path, historical);
  }
  const view = {
    readFileSync(path, encoding) {
      if (!snapshots.has(path)) return raw.readFileSync(path, encoding);
      const content = snapshots.get(path);
      if (content === null) throw Object.assign(new Error(`Historical source does not exist: ${path}`), { code: 'ENOENT' });
      return encoding ? content : Buffer.from(content);
    },
    existsSync(path) { return snapshots.has(path) ? snapshots.get(path) !== null : raw.existsSync(path); },
    readdirSync(dir, options) {
      return raw.readdirSync(dir, options).filter((entry) => snapshots.get(`${dir}/${typeof entry === 'string' ? entry : entry.name}`) !== null);
    },
  };
  if (active) verifyReadAuthority(raw, view);
  return view;
}

export const historicalSources = evidenceView();
