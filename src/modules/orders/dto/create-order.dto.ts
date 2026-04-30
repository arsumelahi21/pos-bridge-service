import {
  IsString,
  IsNumber,
  IsArray,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

class CustomerDto {
 
  @ApiProperty()  
  @IsString()
  name: string;

  @ApiProperty()
  @IsString()
  phone: string;
}

class ItemDto {
  @ApiProperty()  
  @IsString()
  item_id: string;

  @ApiProperty()
  @IsString()
  name: string;


  @ApiProperty()
  @IsNumber()
  quantity: number;


  @ApiProperty()
  @IsNumber()
  unit_price: number;

  @ApiProperty()
  @IsArray()
  modifiers: string[];
}

export class CreateOrderDto {
  
  @ApiProperty()  
  @IsString()
  order_id: string;


  @ApiProperty()
  @IsString()
  platform: string;


  @ApiProperty()
  @IsString()
  restaurant_id: string;

  @ApiProperty()
  @IsString()
  timestamp: string;

  @ApiProperty({ type: CustomerDto })
  @ValidateNested()
  @Type(() => CustomerDto)
  customer: CustomerDto;

  @ApiProperty({ type: [ItemDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ItemDto)
  items: ItemDto[];

  @ApiProperty()
  @IsNumber()
  subtotal: number;

  @ApiProperty()
  @IsNumber()
  delivery_fee: number;

  @ApiProperty()
  @IsNumber()
  total: number;

  @ApiProperty()
  @IsString()
  delivery_address: string;

  
  @ApiProperty()
  @IsString()
  status: string;

   @ApiProperty()
  @IsNumber()
  estimated_delivery_minutes: number;
}