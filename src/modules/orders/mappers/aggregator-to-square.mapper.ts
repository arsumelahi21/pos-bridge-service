// aggregator-to-square.mapper.ts

import { CreateOrderDto } from '../dto/create-order.dto';

export class AggregatorToSquareMapper {
  static map(payload: CreateOrderDto, locationId: string) {
    return {
      idempotency_key: payload.order_id,

      order: {
        location_id: locationId,

        line_items: payload.items.map((item) => ({
          name: item.name,

          quantity: item.quantity.toString(),

          base_price_money: {
            amount: Math.round(item.unit_price * 100), // € → cents
            currency: 'USD',
          },

          note: item.modifiers?.join(', ') || '',
        })),

        fulfillments: [
          {
            type: 'DELIVERY',
            state: 'PROPOSED',
            delivery_details: {
              recipient: {
                display_name: payload.customer.name,
                phone_number: payload.customer.phone,
              },
              address: {
                address_line_1: payload.delivery_address,
              },
              deliver_at: new Date(
                new Date(payload.timestamp).getTime() +
                    payload.estimated_delivery_minutes * 60000,
                ).toISOString(),
            },
          },
        ],

        metadata: {
          platform: payload.platform,
          external_order_id: payload.order_id,
        },
      },
    };
  }
}