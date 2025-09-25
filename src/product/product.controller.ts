import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    ParseIntPipe,
    Patch,
    Post,
    UseGuards,
} from "@nestjs/common";
import { ProductService } from "./product.service";
import { GetUser } from "src/auth/decorater/get-user.decorater";
import * as client from "@prisma/client";
import { AuthGuard } from "@nestjs/passport";
import { CreateProductDto } from "./dto/create-product.dto";
import { UpdateProductDto } from "./dto/update-product.dto";
import { UpdateProductStatusDto } from "./dto/update-product-status.dto";
import {
    ApiTags,
    ApiOperation,
    ApiResponse,
    ApiBearerAuth,
} from "@nestjs/swagger";

@ApiTags("Admin Products")
@ApiBearerAuth()
@Controller("admin/products")
export class ProductAdminController {
    constructor(private readonly productService: ProductService) { }

    @UseGuards(AuthGuard("jwt"))
    @Post()
    @ApiOperation({ summary: "Create a new product (Admin)" })
    @ApiResponse({ status: 201, description: "Product created successfully" })
    async create(
        @GetUser() currentUser: client.User,
        @Body() dto: CreateProductDto,
    ) {
        return this.productService.create(currentUser, dto);
    }

    @UseGuards(AuthGuard("jwt"))
    @Patch(":id")
    @ApiOperation({ summary: "Update product details (Admin)" })
    async update(
        @Param("id", ParseIntPipe) id: number,
        @GetUser() currentUser: client.User,
        @Body() dto: UpdateProductDto,
    ) {
        return this.productService.update(id, currentUser, dto);
    }

    @UseGuards(AuthGuard("jwt"))
    @Patch("/status/:id")
    @ApiOperation({ summary: "Update product status (Admin)" })
    async updateProductStatus(
        @Param("id", ParseIntPipe) id: number,
        @GetUser() currentUser: client.User,
        @Body() dto: UpdateProductStatusDto,
    ) {
        return this.productService.updateProductStatus(id, currentUser, dto);
    }

    @UseGuards(AuthGuard("jwt"))
    @Get(":id")
    @ApiOperation({ summary: "Get product by ID (Admin)" })
    async findOne(@Param("id", ParseIntPipe) id: number) {
        return this.productService.findOne(id);
    }

    @UseGuards(AuthGuard("jwt"))
    @Get()
    @ApiOperation({ summary: "Get all products (Admin)" })
    async findAll() {
        return this.productService.findAll();
    }

    @UseGuards(AuthGuard("jwt"))
    @Delete(":id")
    @ApiOperation({ summary: "Get product by ID (Vendor)" })
    async delete(
        @Param("id", ParseIntPipe) id: number,
        @GetUser() currentUser: client.User,
    ) {
        return this.productService.remove(id, currentUser);
    }
}

@ApiTags("Vendor Products")
@ApiBearerAuth()
@Controller("vendor/products")
export class ProductVendorController {
    constructor(private readonly productService: ProductService) { }

    @UseGuards(AuthGuard("jwt"))
    @Post()
    @ApiOperation({ summary: "Create a new product (Vendor)" })
    async create(
        @GetUser() currentUser: client.User,
        @Body() dto: CreateProductDto,
    ) {
        return this.productService.create(currentUser, dto);
    }

    @UseGuards(AuthGuard("jwt"))
    @Patch(":id")
    @ApiOperation({ summary: "Update product (Vendor)" })
    async update(
        @Param("id", ParseIntPipe) id: number,
        @GetUser() currentUser: client.User,
        @Body() dto: UpdateProductDto,
    ) {
        return this.productService.update(id, currentUser, dto);
    }

    @UseGuards(AuthGuard("jwt"))
    @Get(":id")
    @ApiOperation({ summary: "Get product by ID (Vendor)" })
    async findOne(
        @Param("id", ParseIntPipe) id: number,
        @GetUser() currentUser: client.User,
    ) {
        return this.productService.findOne(id);
    }

    @UseGuards(AuthGuard("jwt"))
    @Get()
    @ApiOperation({ summary: "Get all products (Vendor)" })
    async findAll() {
        return this.productService.findAll();
    }

    @UseGuards(AuthGuard("jwt"))
    @Delete(":id")
    @ApiOperation({ summary: "Get product by ID (Vendor)" })
    async delete(
        @Param("id", ParseIntPipe) id: number,
        @GetUser() currentUser: client.User,
    ) {
        return this.productService.remove(id, currentUser);
    }
}

@ApiTags("Public Products")
@Controller("public/products")
export class ProductPublicController {
    constructor(private readonly productService: ProductService) { }

    @Get(":id")
    @ApiOperation({ summary: "Get product by ID (Public)" })
    async findOne(@Param("id", ParseIntPipe) id: number) {
        return this.productService.findOne(id);
    }

    @Get()
    @ApiOperation({ summary: "Get all products (Public)" })
    async findAll() {
        return this.productService.findAll();
    }
}
