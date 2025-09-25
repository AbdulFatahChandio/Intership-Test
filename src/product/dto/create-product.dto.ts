import { IsNotEmpty, IsOptional, IsString, IsNumber, Min } from "class-validator";
import { Type } from "class-transformer";

export class CreateProductDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsOptional()
    @IsString()
    description?: string;

    @Type(() => Number)
    @IsNumber()
    // @Min(0.01, { message: "Price must be greater than 0" })
    price: number;

    @Type(() => Number)
    @IsNumber()
    // @Min(0, { message: "Stock cannot be negative" })
    stock: number;

    @IsString()
    @IsNotEmpty()
    category: string;
}
