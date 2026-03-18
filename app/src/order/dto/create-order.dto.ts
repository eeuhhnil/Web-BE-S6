import { ApiProperty } from "@nestjs/swagger";
import { StatusOrder } from "@prisma/client";
import { IsNotEmpty, IsString } from "class-validator";

export class CreateOrderDto {
    @ApiProperty({ 
        description: 'The ID of the user'
    })
    @IsString()
    @IsNotEmpty()
    userId: string;
  
    @ApiProperty({ 
        enum: StatusOrder ,
        description:'The status of the order'
    })
    @IsNotEmpty()
    status: StatusOrder;
}
