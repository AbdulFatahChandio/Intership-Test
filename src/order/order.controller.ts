import {
  Controller,
  Post,
  Body,
  Get,
  Param,
  UseGuards,
  Patch,
} from "@nestjs/common";
import { OrderService } from "./order.service";
import { GetUser } from "src/auth/decorater/get-user.decorater";
import * as client from "@prisma/client";
import { CreateOrderDto } from "./dto/create-order.dto";
import { AuthGuard } from "@nestjs/passport";
import { UpdateOrderItemStatusDto } from "./dto/update-oder-status.dto";
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from "@nestjs/swagger";

@ApiTags("Orders (Admin/Vendor)") 
@ApiBearerAuth() 
@Controller("orders")
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @UseGuards(AuthGuard("jwt"))
  @Patch(":id")
  @ApiOperation({ summary: "Update order item status (Admin/Vendor only)" })
  @ApiResponse({ status: 200, description: "Order item status updated" })
  @ApiResponse({ status: 403, description: "Forbidden" })
  async update(
    @Param("id") id: number,
    @GetUser() currentUser: client.User,
    @Body() dto: UpdateOrderItemStatusDto,
  ) {
    return this.orderService.updateOrderItemStatus(id, currentUser, dto);
  }

  @UseGuards(AuthGuard("jwt"))
  @Get()
  @ApiOperation({ summary: "Get all orders (Admin/Vendor)" })
  @ApiResponse({ status: 200, description: "Orders fetched successfully" })
  async getAll(@GetUser() currentUser: client.User) {
    return this.orderService.getAll(currentUser);
  }

  @Get(":id")
  @ApiOperation({ summary: "Get order by ID (Admin/Vendor)" })
  @ApiResponse({ status: 200, description: "Order fetched successfully" })
  @ApiResponse({ status: 404, description: "Order not found" })
  async getOne(@Param("id") id: number) {
    return this.orderService.getOne(id);
  }

  
}

@ApiTags("Orders (User)") 
@ApiBearerAuth()
@Controller("user/orders")
export class OrderPublicController {
  constructor(private readonly orderService: OrderService) {}

  @UseGuards(AuthGuard("jwt"))
  @Post()
  @ApiOperation({ summary: "Create new order (User)" })
  @ApiResponse({ status: 201, description: "Order created successfully" })
  async create(
    @GetUser() currentUser: client.User,
    @Body() dto: CreateOrderDto,
  ) {
    return this.orderService.create(currentUser, dto);
  }

  @UseGuards(AuthGuard("jwt"))
  @Patch(":id")
  @ApiOperation({ summary: "Update order item status (User)" })
  @ApiResponse({ status: 200, description: "Order item updated successfully" })
  async update(
    @Param("id") id: number,
    @GetUser() currentUser: client.User,
    @Body() dto: UpdateOrderItemStatusDto,
  ) {
    return this.orderService.updateOrderItemStatus(id, currentUser, dto);
  }

  @UseGuards(AuthGuard("jwt"))
  @Get()
  @ApiOperation({ summary: "Get all orders (User)" })
  async getAll(@GetUser() currentUser: client.User) {
    return this.orderService.getAll(currentUser);
  }

  @Get(":id")
  @ApiOperation({ summary: "Get order by ID (User)" })
  @ApiResponse({ status: 200, description: "Order fetched successfully" })
  @ApiResponse({ status: 404, description: "Order not found" })
  async getOne(@Param("id") id: string) {
    return this.orderService.getOne(Number(id));
  }
}
