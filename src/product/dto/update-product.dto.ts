import { IsNotEmpty, IsOptional, IsString, IsNumber, Min, IsEnum } from "class-validator";
import { Type } from "class-transformer";
import { Status } from "@prisma/client";

export class UpdateProductDto {
    @IsString()
    @IsOptional()
    name?: string;

    @IsOptional()
    @IsString()
    description?: string;

    @Type(() => Number)
    @IsOptional()
    @IsNumber()
    // @Min(0.01, { message: "Price must be greater than 0" })
    price?: number;

    @Type(() => Number)
    @IsOptional()
    @IsNumber()
    // @Min(0, { message: "Stock cannot be negative" })
    stock?: number;

    @IsString()
    @IsOptional()
    category?: string;
}
