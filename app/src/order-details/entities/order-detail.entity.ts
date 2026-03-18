import { ApiProperty } from "@nestjs/swagger";
import { OrderDetail as OrderDetailModel } from "@prisma/client";
export class OrderDetail implements OrderDetailModel {
    @ApiProperty()
    id: string;
    @ApiProperty()
    orderId: string;
    @ApiProperty()
    productId: string;
    @ApiProperty()
    createdAt: Date;
    @ApiProperty()
    updatedAt: Date;
}