import { Module } from "@nestjs/common";
import { OrderController, OrderPublicController } from "./order.controller";
import { OrderService } from "./order.service";


@Module({
    controllers: [OrderController , OrderPublicController],
    providers: [OrderService],
})
export class OrderModule { }
