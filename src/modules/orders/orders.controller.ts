import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { SquareClient } from './clients/square.client';
import { CreateOrderDto } from './dto/create-order.dto';

@Controller('orders')
export class OrdersController {
  
  constructor(private readonly ordersService: OrdersService,
    private readonly squareClient: SquareClient) {}

  @Post('ingest')
  async ingestOrder(@Body() payload: CreateOrderDto) {
    return this.ordersService.processOrder(payload);
  }
  @Get(':id')
  async getOrder(@Param('id') id: string) {
    return this.squareClient.getOrder(id);
    }
}