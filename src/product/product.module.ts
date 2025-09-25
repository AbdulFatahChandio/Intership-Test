import { Module } from "@nestjs/common";
import { ProductService } from "./product.service";
import { ProductAdminController, ProductPublicController, ProductVendorController } from "./product.controller";

@Module({
    controllers: [ProductAdminController, ProductVendorController, ProductPublicController ,  ],
    providers: [ProductService],
})
export class ProductModule { }
