import {
  Injectable,
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { AggregatorToSquareMapper } from './mappers/aggregator-to-square.mapper';
import { SquareClient } from './clients/square.client';
import { ConfigService } from '@nestjs/config';
import { retry } from 'src/common/utils/retry.util';

@Injectable()
export class OrdersService {
  constructor(
    private readonly squareClient: SquareClient,
    private readonly configService: ConfigService,
  ) {}

  async processOrder(payload: CreateOrderDto) {
    // 1. Validate subtotal
    const calculatedSubtotal = payload.items.reduce(
      (sum, item) => sum + item.unit_price * item.quantity,
      0,
    );

    if (calculatedSubtotal !== payload.subtotal) {
      throw new BadRequestException('Subtotal mismatch');
    }

    // 2. Get location from env
    const locationId =
      this.configService.getOrThrow<string>('SQUARE_LOCATION_ID');

    // 3. Map to Square format
    const squarePayload = AggregatorToSquareMapper.map(
      payload,
      locationId,
    );

    console.log(
      'Mapped Payload:',
      JSON.stringify(squarePayload, null, 2),
    );

    // 4. Send with retry logic
    try {
      const response = await retry(
        () => this.squareClient.createOrder(squarePayload),
        3,     // max retries
        1000,  // initial delay
      );

      return {
        status: 'success',
        message: 'Order successfully sent to POS',
        data: response,
      };
    } catch (error) {
      console.error('Final Failure:', error.message);

      throw new InternalServerErrorException(
        'Unable to process order after retries',
        );
    }
  }
}