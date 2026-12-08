import { BadRequestException, Injectable } from '@nestjs/common';
import { sql } from 'kysely';
import { TransactionManager } from '../../../platform/database/transaction-manager';
import { DomainError } from '../../../shared/errors/domain-error';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function staffOrderId(input: unknown): string {
  if (typeof input !== 'string' || input.length !== 36 || !UUID.test(input)) {
    throw new BadRequestException('VALIDATION_ERROR');
  }
  return input.toLowerCase();
}

export function staffOrderPage(cursor: unknown, limit: unknown) {
  if (limit !== undefined && (typeof limit !== 'string' || !/^(?:[1-9][0-9]?|100)$/.test(limit))) {
    throw new BadRequestException('VALIDATION_ERROR');
  }
  return { cursor: cursor === undefined ? undefined : staffOrderId(cursor), limit: limit === undefined ? 25 : Number(limit) };
}

type OrderRow = {
  id: string; order_number: string; status: string; payment_status: string;
  total_toman: string; created_at: Date; updated_at: Date;
};
type DetailRow = OrderRow & { subtotal_toman: string; discount_toman: string; shipping_toman: string; tax_toman: string };
type HistoryRow = { id: string; from_status: string | null; to_status: string; created_at: Date };

function money(amount: string): number {
  const value = Number(amount);
  if (!Number.isSafeInteger(value) || value < 0) throw new Error('ORDER_AMOUNT_OUT_OF_RANGE');
  return value;
}

function summary(row: OrderRow) {
  return {
    id: row.id, order_number: row.order_number, order_status: row.status,
    payment_status: row.payment_status, grand_total_toman: money(row.total_toman),
    created_at: row.created_at.toISOString(), updated_at: row.updated_at.toISOString(),
  };
}

function page<Row extends {id: string}, Item>(rows: Row[], limit: number, project: (row: Row) => Item) {
  const visible = rows.slice(0, limit);
  const has_more = rows.length > limit;
  return { items: visible.map(project), __pagination: { has_more, next_cursor: has_more ? visible.at(-1)?.id ?? null : null } };
}

@Injectable()
export class AdminOrderReadService {
  constructor(private readonly tx: TransactionManager) {}

  async list(rawCursor: unknown, rawLimit: unknown) {
    const {cursor, limit} = staffOrderPage(rawCursor, rawLimit);
    const db = this.tx.readonly();
    if (cursor && !(await sql<{id: string}>`SELECT id FROM orders.orders WHERE id=${cursor}::uuid`.execute(db)).rows[0]) {
      throw new BadRequestException('INVALID_CURSOR');
    }
    const before = cursor
      ? sql`WHERE (created_at,id) < (SELECT created_at,id FROM orders.orders WHERE id=${cursor}::uuid)`
      : sql``;
    const result = await sql<OrderRow>`SELECT id,order_number,status,payment_status,total_toman,created_at,updated_at
      FROM orders.orders ${before} ORDER BY created_at DESC,id DESC LIMIT ${limit + 1}`.execute(db);
    return page(result.rows, limit, summary);
  }

  async detail(rawId: unknown) {
    const id = staffOrderId(rawId);
    const result = await sql<DetailRow>`SELECT id,order_number,status,payment_status,total_toman,created_at,updated_at,
      subtotal_toman,discount_toman,shipping_toman,tax_toman FROM orders.orders WHERE id=${id}::uuid`.execute(this.tx.readonly());
    const row = result.rows[0];
    if (!row) throw new DomainError('ORDER_NOT_FOUND', 'سفارش پیدا نشد.');
    return { ...summary(row), subtotal_toman: money(row.subtotal_toman),
      discount_total_toman: money(row.discount_toman), shipping_charge_toman: money(row.shipping_toman),
      tax_total_toman: money(row.tax_toman) };
  }

  async timeline(rawId: unknown, rawCursor: unknown, rawLimit: unknown) {
    const id = staffOrderId(rawId);
    const {cursor, limit} = staffOrderPage(rawCursor, rawLimit);
    await this.orderStatus(id);
    const db = this.tx.readonly();
    if (cursor && !(await sql<{id: string}>`SELECT id FROM orders.order_status_history WHERE id=${cursor}::uuid AND order_id=${id}::uuid`.execute(db)).rows[0]) {
      throw new BadRequestException('INVALID_CURSOR');
    }
    const after = cursor
      ? sql`AND (created_at,id) > (SELECT created_at,id FROM orders.order_status_history WHERE id=${cursor}::uuid AND order_id=${id}::uuid)`
      : sql``;
    const result = await sql<HistoryRow>`SELECT id,from_status,to_status,created_at FROM orders.order_status_history
      WHERE order_id=${id}::uuid ${after} ORDER BY created_at,id LIMIT ${limit + 1}`.execute(db);
    return page(result.rows, limit, row => ({ id: row.id, from_status: row.from_status,
      to_status: row.to_status, created_at: row.created_at.toISOString() }));
  }

  async allowedActions(rawId: unknown) {
    const id = staffOrderId(rawId);
    const order_status = await this.orderStatus(id);
    // No staff command is implemented or authorized in this slice.
    return { id, order_status, allowed_actions: [] as [], reason: 'STAFF_ORDER_COMMANDS_UNAVAILABLE' as const };
  }

  private async orderStatus(id: string) {
    const row = (await sql<{status: string}>`SELECT status FROM orders.orders WHERE id=${id}::uuid`.execute(this.tx.readonly())).rows[0];
    if (!row) throw new DomainError('ORDER_NOT_FOUND', 'سفارش پیدا نشد.');
    return row.status;
  }
}
