import { ApiProperty } from "@nestjs/swagger";
import { User as UserModel } from "@prisma/client";
export class User implements UserModel{
    @ApiProperty()
    id: string;
    @ApiProperty()
    email: string;
    @ApiProperty()
    name: string;
    @ApiProperty()
    password: string;
    @ApiProperty()
    address: string;
    @ApiProperty()
    createdAt: Date;
    @ApiProperty()
    updatedAt: Date;
}