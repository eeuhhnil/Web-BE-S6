import { ApiProperty } from "@nestjs/swagger";
import { Category as CategoryModel } from "@prisma/client";

export class Category implements CategoryModel {
    @ApiProperty()
    id: string;
    @ApiProperty()
    name: string;
    @ApiProperty()
    createdAt: Date;
    @ApiProperty()
    updatedAt: Date;
}