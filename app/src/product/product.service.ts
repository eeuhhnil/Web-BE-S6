import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class ProductService {
  constructor(private prisma: PrismaService) {}

  async create(createProductDto: CreateProductDto) {
    return await this.prisma.product.create({ data: createProductDto });
  }

  async findAll(page: number = 1, pageSize: number = 2) {
    const offset  = (page - 1) * pageSize;
    const products = await this.prisma.product.findMany({
      skip: offset,
      take: pageSize,
    });
    const totalCount = await this.prisma.product.count();
    return {
      totalCount,
      page,
      pageSize,
      data: products,
    };
  }

  async findOne(id: string) {
    return await this.prisma.product.findFirstOrThrow({ where: { id } });
  }

  async update(id: string, updateProductDto: UpdateProductDto) {
    const existingProduct = await this.findOne(id);
    if (!existingProduct) {
      throw new NotFoundException('Product not found');
    }

    return await this.prisma.product.update({ where: { id }, data: updateProductDto });
  }

  async remove(id: string) {
    return await this.prisma.product.delete({ where: { id } });
  }
}
