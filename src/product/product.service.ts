import { ForbiddenException, Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "prisma/prisma.service";

import { User } from "@prisma/client";
import { CreateProductDto } from "./dto/create-product.dto";
import { UpdateProductDto } from "./dto/update-product.dto";
import { UpdateProductStatusDto } from "./dto/update-product-status.dto";


@Injectable()
export class ProductService {
    constructor(private readonly prisma: PrismaService) { }

    async create(currentUser: User, dto: CreateProductDto) {
        const vendor = await this.prisma.user.findUnique({
            where: { id: currentUser.id },
            include: { role: true },
        });

        if (!vendor) {
            throw new NotFoundException(`Vendor with ID ${currentUser.id} not found`);
        }

        const productStatus = vendor.role?.name === "admin" ? "approved" : "pending";

        const product = await this.prisma.product.create({
            data: {
                name: dto.name,
                description: dto.description,
                price: dto.price,
                stock: dto.stock,
                category: dto.category,
                vendorId: currentUser.id,
                status: productStatus,
            },
        });

        return {
            message: "Product created successfully",
            status: "success",
            data: {
                id: product.id,
                name: product.name,
                description: product.description,
                price: product.price,
                stock: product.stock,
                category: product.category,
                vendorId: product.vendorId,
                status: product.status,
                createdAt: product.createdAt,
            },
        };
    }

    async findAll() {
        const products = await this.prisma.product.findMany({
            // include: { vendor: true },
        });

        return {
            message: "Products fetched successfully",
            status: "success",
            data: products,
        };
    }

    async findOne(id: number) {
        const product = await this.prisma.product.findUnique({
            where: { id: id },
            // include: { vendor: true },
        });

        if (!product) {
            throw new NotFoundException(`Product with ID ${id} not found`);
        }

        return {
            message: "Product fetched successfully",
            status: "success",
            data: product,
        };
    }

    async update(id: number, currentUser: User, dto: UpdateProductDto) {
        const product = await this.prisma.product.findUnique({ where: { id: id } });

        if (!product) {
            throw new NotFoundException(`Product with ID ${id} not found`);
        }

        if (product.vendorId !== currentUser.id) {
            throw new ForbiddenException("You are not allowed to update this product");
        }

        const updated = await this.prisma.product.update({
            where: { id: id },
            data: {
                name: dto.name ?? product.name,
                description: dto.description ?? product.description,
                price: dto.price ?? product.price,
                stock: dto.stock ?? product.stock,
                category: dto.category ?? product.category,
            },
        });

        return {
            message: "Product updated successfully",
            status: "success",
            data: {
                id: updated.id,
                name: updated.name,
                description: updated.description,
                price: updated.price,
                stock: updated.stock,
                category: updated.category,
                vendorId: updated.vendorId,
                status: updated.status
            },
        };
    }

    async updateProductStatus(id: number, currentUser: User, dto: UpdateProductStatusDto) {
        const product = await this.prisma.product.findUnique({ where: { id } });

        if (!product) {
            throw new NotFoundException(`Product with ID ${id} not found`);
        }
        const role = await this.prisma.role.findUnique({
            where: { id: currentUser.roleId },
        });

        if (!role || role.name !== "admin") {
            throw new ForbiddenException("Only admins can update product status");
        }

        const updated = await this.prisma.product.update({
            where: { id },
            data: { status: dto.status },
        });

        return {
            message: "Product status updated successfully",
            status: "success",
            data: {
                id: updated.id,
                name: updated.name,
                description: updated.description,
                price: updated.price,
                stock: updated.stock,
                category: updated.category,
                vendorId: updated.vendorId,
                status: updated.status,
                updatedAt: updated.updatedAt,
            },
        };
    }

    async remove(id: number, currentUser: User) {
       
        const userWithRole = await this.prisma.user.findUnique({
            where: { id: currentUser.id },
            include: { role: true },
        });

        if (!userWithRole) {
            throw new NotFoundException(`User with ID ${currentUser.id} not found`);
        }

        const product = await this.prisma.product.findUnique({ where: { id } });

        if (!product) {
            throw new NotFoundException(`Product with ID ${id} not found`);
        }

        const roleName = userWithRole.role?.name;

      
        if (roleName === "admin") {
            await this.prisma.product.delete({ where: { id } });
            return {
                message: "Product deleted successfully by admin",
                status: "success",
                data: { id },
            };
        }

       
        if (roleName === "vendor") {
            if (product.vendorId !== currentUser.id) {
                throw new ForbiddenException("You are not allowed to delete this product");
            }

            await this.prisma.product.delete({ where: { id } });
            return {
                message: "Product deleted successfully by vendor",
                status: "success",
                data: { id },
            };
        }

        throw new ForbiddenException("You are not allowed to delete this product");
    }



}
