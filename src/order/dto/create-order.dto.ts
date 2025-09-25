import { IsArray, ArrayNotEmpty, IsNumber } from "class-validator";
import { Type } from "class-transformer";

export class CreateOrderDto {
    @IsArray()
    @ArrayNotEmpty()
    @Type(() => Number)
    @IsNumber({}, { each: true })
    productIds: number[];
}
