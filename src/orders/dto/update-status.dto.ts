import { IsEnum } from 'class-validator';
import { OrderStatus } from '@medicint-app/types';

export class UpdateStatusDto {
  @IsEnum(OrderStatus) // only accepts valid OrderStatus values
  status!: OrderStatus;
}
