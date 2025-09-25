import { IsEnum } from "class-validator";
import { OrderStatus } from "@prisma/client";

export class UpdateOrderItemStatusDto {
  @IsEnum(OrderStatus, {
    message: "Status must be either 'processing' or 'shipped'",
  })
  orderStatus: OrderStatus;
}
