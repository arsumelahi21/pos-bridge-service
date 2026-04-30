import { Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import axios from 'axios';
import { ConfigService } from '@nestjs/config';



@Injectable()
export class SquareClient {
  private readonly baseUrl: string;
  private readonly token: string;

  constructor(private configService: ConfigService) {
    this.baseUrl =
      this.configService.getOrThrow<string>('SQUARE_BASE_URL');
    this.token =
      this.configService.getOrThrow<string>('SQUARE_ACCESS_TOKEN');
  }

  async createOrder(payload: any) {
    try {
      const response = await axios.post(
        `${this.baseUrl}/v2/orders`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${this.token}`,
            'Content-Type': 'application/json',
          },
        },
      );

      return response.data;
    } catch (error) {
      console.error(
        'Square API Error:',
        error?.response?.data || error.message,
      );

      throw new InternalServerErrorException(
        'Failed to create order in POS',
      );
    }
  }
  async getOrder(orderId: string) {
    try {
      const response = await axios.get(
        `${this.baseUrl}/v2/orders/${orderId}`,
        {
          headers: {
            Authorization: `Bearer ${this.token}`,
          },
        },
      );

      return response.data;
    } catch (error) {
      const squareError = error?.response?.data;

      // Handle NOT FOUND specifically
      if (
        squareError?.errors?.[0]?.code === 'NOT_FOUND' ||
        error?.response?.status === 404
      ) {
        throw new NotFoundException(`Order ${orderId} not found`);
      }

      console.error('Square Fetch Error:', squareError);

      throw new InternalServerErrorException(
        'Failed to fetch order from POS',
      );
    }
  }
}