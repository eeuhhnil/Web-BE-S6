import { ApiProperty } from "@nestjs/swagger";
import { StatusOrder } from "@prisma/client";
import { IsNotEmpty, IsOptional, IsString } from "class-validator";

export class UpdateOrderDto {
    @ApiProperty({ 
        description: 'The ID of the user'
    })
    @IsString()
    @IsOptional()
    userId?: string;
  
    @ApiProperty({ 
        enum: StatusOrder ,
        description:'The status of the order'
    })
    @IsOptional()
    @IsNotEmpty()
    status?: StatusOrder;
}