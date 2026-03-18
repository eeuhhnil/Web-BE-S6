import { ApiProperty } from '@nestjs/swagger';

export class UpdateProductDto {
    @ApiProperty({ 
        description: 'The product name',
        example: 'Product Name'
    })
    name?: string;

    @ApiProperty({ 
        description: 'The product description',
        example: 'Product Description'
    })
    description?: string;

    @ApiProperty({ 
        description: 'The product price',
        example: 10
    })
    price?: number;

    @ApiProperty({ 
        description: 'The product amount',
        example: 100
    })
    amount?: number;

    @ApiProperty({ 
        description: 'The product category id',
        example: 'category-id'
    })
    categoryId?: string;

    @ApiProperty({ 
        description: 'The product updated date',
        example: '2024-04-01'
    })
    updatedAt: Date;
}