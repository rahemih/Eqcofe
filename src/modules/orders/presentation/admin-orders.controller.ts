import { Controller, Get, Header, Inject, Param, Query } from '@nestjs/common';
import { Permissions, StaffOnly } from '../../../platform/auth/auth.decorators';
import { AdminOrderReadService } from '../application/admin-order-read.service';

@StaffOnly()
@Permissions('orders.view')
@Controller('admin/orders')
export class AdminOrdersController {
  constructor(@Inject(AdminOrderReadService) private readonly orders: AdminOrderReadService) {}

  @Header('Cache-Control', 'no-store')
  @Get()
  list(@Query('cursor') cursor?: string, @Query('limit') limit?: string) {
    return this.orders.list(cursor, limit);
  }

  @Header('Cache-Control', 'no-store')
  @Get(':id')
  detail(@Param('id') id: string) {
    return this.orders.detail(id);
  }

  @Header('Cache-Control', 'no-store')
  @Get(':id/timeline')
  timeline(@Param('id') id: string, @Query('cursor') cursor?: string, @Query('limit') limit?: string) {
    return this.orders.timeline(id, cursor, limit);
  }

  @Header('Cache-Control', 'no-store')
  @Get(':id/allowed-actions')
  allowedActions(@Param('id') id: string) {
    return this.orders.allowedActions(id);
  }
}
