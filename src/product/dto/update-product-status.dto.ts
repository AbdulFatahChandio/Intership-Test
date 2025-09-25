import { Status } from "@prisma/client";
import { IsEnum, IsOptional } from "class-validator";

export class UpdateProductStatusDto {

    @IsEnum(Status)
    @IsOptional()
    status: Status
}