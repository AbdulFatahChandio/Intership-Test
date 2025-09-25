import { ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import { User } from "@prisma/client";
import { PrismaService } from "prisma/prisma.service";
import { CreateOrderDto } from "./dto/create-order.dto";
import { UpdateOrderItemStatusDto, } from "./dto/update-oder-status.dto";


@Injectable()
export class OrderService {
    constructor(private prisma: PrismaService) { }

    async create(currentUser: User, dto: CreateOrderDto) {
        const user = await this.prisma.user.findUnique({
            where: { id: currentUser.id },
        });

        if (!user) {
            throw new NotFoundException(`User with ID ${currentUser.id} not found`);
        }

        const products = await this.prisma.product.findMany({
            where: { id: { in: dto.productIds } },
        });

        if (!products || products.length === 0) {
            throw new NotFoundException(`No valid products found for given IDs`);
        }

        const totalAmount = products.reduce(
            (sum, product) => sum + Number(product.price),
            0,
        );

        const order = await this.prisma.order.create({
            data: {
                userId: currentUser.id,
                totalAmount,
                orderItems: {
                    create: products.map((p) => ({
                        productId: p.id,
                        price: p.price,
                        orderStatus: "processing", // 👈 default
                    })),
                },
            },
            include: {
                orderItems: {
                    include: { product: true },
                },
            },
        });

        return {
            message: "Order created successfully",
            status: "success",
            data: {
                id: order.id,
                userId: order.userId,
                totalAmount: order.totalAmount,
                products: order.orderItems.map((item) => ({
                    productId: item.productId,
                    productName: item.product.name,
                    price: item.price,
                    orderStatus: item.orderStatus,
                })),
                createdAt: order.createdAt,
            },
        };
    }

    async updateOrderItemStatus(
        id: number,
        currentUser: User,
        dto: UpdateOrderItemStatusDto
    ) {
        const orderItem = await this.prisma.orderItem.findUnique({
            where: { id: id },
            include: { product: true },
        });

        if (!orderItem) {
            throw new NotFoundException(`Order item with ID ${id} not found`);
        }

        const userWithRole = await this.prisma.user.findUnique({
            where: { id: currentUser.id },
            include: { role: true },
        });

        if (!userWithRole) {
            throw new NotFoundException(`User with ID ${currentUser.id} not found`);
        }

        const isAdmin = userWithRole.role?.name === "admin";
        const isVendorOwner = orderItem.product.vendorId === currentUser.id;

        if (!isAdmin && !isVendorOwner) {
            throw new ForbiddenException("You are not allowed to update this order item");
        }

        const updated = await this.prisma.orderItem.update({
            where: { id: id },
            data: { orderStatus: dto.orderStatus },
        });

        return {
            message: "Order item status updated successfully",
            status: "success",
            data: updated,
        };
    }

    async getAll(currentUser: User) {
        const userWithRole = await this.prisma.user.findUnique({
            where: { id: currentUser.id },
            include: { role: true },
        });

        if (!userWithRole) {
            throw new NotFoundException(`User with ID ${currentUser.id} not found`);
        }

        const isAdmin = userWithRole.role?.name === "admin";

        let orders;

        if (isAdmin) {

            orders = await this.prisma.order.findMany({
                include: {
                    orderItems: {
                        include: { product: true },
                    },
                },
            });
        } else {

            orders = await this.prisma.order.findMany({
                where: isAdmin
                    ? {}
                    : userWithRole.role?.name === "vendor"
                        ? {
                            orderItems: {
                                some: { product: { vendorId: currentUser.id } },
                            },
                        }
                        : { userId: currentUser.id },
                include: {
                    orderItems: {
                        include: { product: true },
                    },
                },
            });
        }

        return {
            message: "Orders fetched successfully",
            status: "success",
            data: orders.map((order) => ({
                id: order.id,
                userId: order.userId,
                totalAmount: order.totalAmount,
                createdAt: order.createdAt,
                orderItems: order.orderItems.map((item) => ({
                    productId: item.productId,
                    productName: item.product.name,
                    price: item.price,
                    orderStatus: item.orderStatus,
                    vendorId: item.product.vendorId,
                })),
            })),
        };
    }

    async getOne(id: number) {
        const order = await this.prisma.order.findUnique({
            where: { id },
            include: { orderItems: true },
        });

        if (!order) {
            throw new NotFoundException(`Order with ID ${id} not found`);
        }

        return {
            message: "Order fetched successfully",
            status: "success",
            data: order,
        };
    }
}
