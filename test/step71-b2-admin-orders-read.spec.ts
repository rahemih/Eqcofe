import 'reflect-metadata';
import assert from 'node:assert/strict';
import test from 'node:test';
import { ModuleRef, Reflector } from '@nestjs/core';
import { Test } from '@nestjs/testing';
import { FastifyAdapter, NestFastifyApplication } from '@nestjs/platform-fastify';
import { CompiledQuery, Kysely, PostgresDialect } from 'kysely';
import { AdminOrdersController } from '../src/modules/orders/presentation/admin-orders.controller';
import { AdminOrderReadService, staffOrderId, staffOrderPage } from '../src/modules/orders/application/admin-order-read.service';
import { TransactionManager } from '../src/platform/database/transaction-manager';
import { ActorTypeGuard } from '../src/platform/auth/actor-type.guard';
import { PermissionsGuard } from '../src/platform/auth/permissions.guard';
import { SessionGuard } from '../src/platform/auth/session.guard';
import { RequestContextStore } from '../src/platform/request-context/request-context.store';
import { GlobalExceptionFilter } from '../src/platform/http/global-exception.filter';
import { ResponseEnvelopeInterceptor } from '../src/platform/http/response-envelope.interceptor';

const id = '0be10000-5b3e-4e88-9a31-c8e4ed0fc001';
const other = '0be10000-5b3e-4e88-9a31-c8e4ed0fc002';
const time = new Date('2026-12-07T10:00:00Z');
const order = { id, order_number: 'ORD-1', status: 'pending_confirmation', payment_status: 'unpaid',
  subtotal_toman: '100', discount_toman: '5', shipping_toman: '2', tax_toman: '3', total_toman: '100', created_at: time, updated_at: time,
  address_snapshot: { mobile: 'private' }, customer_id: other, reservation_id: other };

function service(rows: unknown[][]) {
  const calls: CompiledQuery[] = [];
  const db = new Kysely({
    dialect: new PostgresDialect({pool: {
      connect: async () => ({ release: () => {}, query: async (sql: string, parameters: readonly unknown[]) => {
        calls.push(CompiledQuery.raw(sql, parameters));
        const values = rows.shift();
        assert.ok(values, 'unexpected database read');
        return { rows: values, rowCount: values.length };
      }}),
      end: async () => {},
    } as never}),
  });
  return { calls, run: new AdminOrderReadService(new TransactionManager(db as never)), close: () => db.destroy() };
}

test('UUID and page validators reject ambiguous, oversized and repeated query values', () => {
  for (const bad of [null, '', 'not-a-uuid', id+'\n', [id]]) assert.throws(() => staffOrderId(bad));
  for (const bad of ['0','101','1.5','1e2',' 1','+1',['1','2'],{},null,'1\n']) assert.throws(() => staffOrderPage(undefined,bad));
  assert.deepEqual(staffOrderPage(undefined,undefined),{cursor:undefined,limit:25});
  assert.deepEqual(staffOrderPage(id.toUpperCase(),'100'),{cursor:id,limit:100});
});

test('list binds row cursor as a parameter, uses stable keyset order, and redacts identifiers and PII', async () => {
  const f=service([[{id:other}],[order,{...order,id:other}]]);
  try {
    const result=await f.run.list(other,'1');
    assert.deepEqual(result.__pagination,{has_more:true,next_cursor:id});
    assert.deepEqual(Object.keys(result.items[0]!).sort(),['created_at','grand_total_toman','id','order_number','order_status','payment_status','updated_at']);
    assert.match(f.calls[1]!.sql,/\(created_at,id\) <.*ORDER BY created_at DESC,id DESC LIMIT/s);
    assert.deepEqual(f.calls[1]!.parameters,[other,2]);
  } finally { await f.close(); }
});

test('timeline binds the cursor to this order, slices results and never returns free-text reasons', async () => {
  const row={id,from_status:null,to_status:'confirmed',created_at:time,reason:'private'};
  const f=service([[{status:'confirmed'}],[{id:other}],[row,{...row,id:other}]]);
  try {
    const result=await f.run.timeline(id,other,'1');
    assert.deepEqual(result.items,[{id,from_status:null,to_status:'confirmed',created_at:time.toISOString()}]);
    assert.deepEqual(result.__pagination,{has_more:true,next_cursor:id});
    assert.deepEqual(f.calls[2]!.parameters,[id,other,id,2]);
    assert.match(f.calls[1]!.sql,/AND order_id=\$2/);
    assert.doesNotMatch(f.calls[2]!.sql,/reason/);
  } finally { await f.close(); }
});

test('detail exposes a safe financial breakdown and actions remain empty for every order status', async () => {
  const f=service([[order], ...['draft','pending_confirmation','confirmed','cancelled','expired','completed'].map(status => [{status}])]);
  try {
    const result=await f.run.detail(id);
    assert.equal(result.grand_total_toman,100);
    assert.equal(result.discount_total_toman,5);
    for(const field of ['address_snapshot','customer_id','reservation_id']) assert.ok(!(field in result));
    for(let i=0;i<6;i++) {
      const result=await f.run.allowedActions(id);
      assert.deepEqual(result.allowed_actions,[]);
      assert.equal(result.reason,'STAFF_ORDER_COMMANDS_UNAVAILABLE');
    }
    assert.ok(f.calls.every(c=>/^SELECT /.test(c.sql)));
  } finally { await f.close(); }
});

test('missing order and wrong collection cursor fail closed', async () => {
  const f=service([[],[],[{status:'confirmed'}],[]]);
  try {
    await assert.rejects(f.run.detail(id),{code:'ORDER_NOT_FOUND'});
    await assert.rejects(f.run.list(other,'1'),{message:'INVALID_CURSOR'});
    await assert.rejects(f.run.timeline(id,other,'1'),{message:'INVALID_CURSOR'});
  } finally { await f.close(); }
});

test('HTTP authorization requires staff session and an explicit grant on all four GETs; POST routes are absent',async () => {
  const f=service([[order],[order],[{status:'confirmed'}],[],[{status:'confirmed'}],[]]);
  const ctx={setActor:()=>{},get:()=>({requestId:'test-request'})} as unknown as RequestContextStore;
  const reflector=new Reflector();
  const resolver={resolve:(req:{headers:Record<string,string>})=>{
    const v=req.headers['x-test-actor'];
    return v ? {type:v==='customer'?'customer':'staff',id,permissions:v==='granted'||v==='customer'?['orders.view']:['fulfillment.view']} : null;
  }};
  const mod=await Test.createTestingModule({controllers:[AdminOrdersController],providers:[{provide:AdminOrderReadService,useValue:f.run}]}).compile();
  const app=mod.createNestApplication<NestFastifyApplication>(new FastifyAdapter(),{logger:false});
  app.useGlobalGuards(new SessionGuard(reflector,{get:()=>resolver} as unknown as ModuleRef,ctx),
    new ActorTypeGuard(reflector),new PermissionsGuard(reflector));
  app.useGlobalFilters(new GlobalExceptionFilter(ctx));
  app.useGlobalInterceptors(new ResponseEnvelopeInterceptor(reflector,ctx));
  try {
    await app.init(); await app.getHttpAdapter().getInstance().ready();
    const urls=['/admin/orders','/admin/orders/'+id,'/admin/orders/'+id+'/timeline','/admin/orders/'+id+'/allowed-actions'];
    for(const url of urls) {
      for(const [actor,status] of [['',401],['customer',403],['staff',403]] as const) {
        const response=await app.inject({method:'GET',url,headers:{'x-test-actor':actor}});
        assert.equal(response.statusCode,status,url);
      }
    }
    assert.equal(f.calls.length,0);
    for(const url of urls) {
      const response=await app.inject({method:'GET',url,headers:{'x-test-actor':'granted'}});
      assert.equal(response.statusCode,200,response.body);
      assert.equal(response.headers['cache-control'],'no-store');
      assert.equal(response.json().success,true);
      if(url===urls[0]||url===urls[2]) assert.deepEqual(response.json().meta.pagination,{has_more:false,next_cursor:null});
      if(url===urls[3]) assert.deepEqual(response.json().data.allowed_actions,[]);
    }
    const invalid=await app.inject({method:'GET',url:'/admin/orders/'+id+'/timeline?limit=101',headers:{'x-test-actor':'granted'}});
    assert.equal(invalid.statusCode,400);
    for(const path of ['confirm','cancel','complete']) {
      const response=await app.inject({method:'POST',url:'/admin/orders/'+id+'/'+path,headers:{'x-test-actor':'granted'}});
      assert.equal(response.statusCode,404);
    }
    const missing=await app.inject({method:'GET',url:'/admin/orders/'+other,headers:{'x-test-actor':'granted'}});
    assert.equal(missing.statusCode,404);
  } finally { await app.close(); await f.close(); }
});
