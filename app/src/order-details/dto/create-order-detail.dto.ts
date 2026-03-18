import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString } from "class-validator";

export class CreateOrderDetailDto {
    @ApiProperty({ 
        description: 'The ID of the order'
    })
    @IsString()
    @IsNotEmpty()
    orderId: string;
  
    @ApiProperty({ 
        description: 'The ID of the product'
    })
    @IsString()
    @IsNotEmpty()
    productId: string;
}
