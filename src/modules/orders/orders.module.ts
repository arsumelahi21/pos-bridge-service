import { Module } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { OrdersController } from './orders.controller';
import { SquareClient } from './clients/square.client';

@Module({
  controllers: [OrdersController],
  providers: [OrdersService, SquareClient],
})
export class OrdersModule {}