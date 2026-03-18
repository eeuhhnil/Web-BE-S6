import { ApiProperty } from "@nestjs/swagger";
import { $Enums, Order as OrderModel } from "@prisma/client";
export class Order implements OrderModel {
    @ApiProperty()
    id: string;
    @ApiProperty()
    userId: string;
    @ApiProperty()
    status: $Enums.StatusOrder;
    @ApiProperty()
    createdAt: Date;
    @ApiProperty()
    updatedAt: Date;
}

