import { ApiProperty } from "@nestjs/swagger";
import { Product as ProductModel } from "@prisma/client";
export class Product implements ProductModel{
    @ApiProperty()
    id: string;
    @ApiProperty()
    name: string;
    @ApiProperty()
    price: number;
    @ApiProperty()
    description: string;
    @ApiProperty()
    amount: number;
    @ApiProperty()
    categoryId: string;
    @ApiProperty()
    createdAt: Date;
    @ApiProperty()
    updatedAt: Date;
}
