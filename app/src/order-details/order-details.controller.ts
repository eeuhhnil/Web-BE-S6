import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { OrderDetailsService } from './order-details.service';
import { CreateOrderDetailDto } from './dto/create-order-detail.dto';
import { UpdateOrderDetailDto } from './dto/update-order-detail.dto';
import { ApiBadRequestResponse, ApiCreatedResponse, ApiInternalServerErrorResponse, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { OrderDetail } from './entities/order-detail.entity';

@Controller('order-details')
@ApiTags('order-details')
export class OrderDetailsController {
  constructor(private readonly orderDetailsService: OrderDetailsService) {}

  @ApiOperation({summary: 'Add new order detail'})
  @ApiCreatedResponse({description: 'The order detail has been successfully created'})
  @ApiInternalServerErrorResponse({description: 'Internal Server Error!' })
  @ApiBadRequestResponse({description: 'Bad request!'})
  @Post()
  create(@Body() createOrderDetailDto: CreateOrderDetailDto) {
    return this.orderDetailsService.create(createOrderDetailDto);
  }

  @ApiOperation({summary: 'Get all order details]'})
  @ApiOkResponse({description: 'Get all order details successfully!'})
  @ApiInternalServerErrorResponse({description: 'Internal Server Error!' })
  @Get()
  findAll() {
    return this.orderDetailsService.findAll();
  }

  @ApiOperation({summary: 'Get order detail by id'})
  @ApiOkResponse({description: 'Get order detail by id successfully!',  type:OrderDetail})
  @ApiInternalServerErrorResponse({description: 'Internal Server Error!' })
  @Get('/:{id}')
  findOne(@Param('id') id: string) {
    return this.orderDetailsService.findOne(id);
  }

  @ApiOperation({ summary: 'Update order detail by id' })
  @ApiOkResponse({ description: 'The order detail has been successfully updated!' })
  @ApiInternalServerErrorResponse({ description: 'Internal Server Error!' })
  @Patch('/:{id}')
  update(@Param('id') id: string, @Body() updateOrderDetailDto: UpdateOrderDetailDto) {
    return this.orderDetailsService.update(id, updateOrderDetailDto);
  }

  @ApiOperation({summary: 'Delete order detail by id'})
  @ApiOkResponse({description: 'Delete order detail by id successfully!'})
  @ApiInternalServerErrorResponse({description: 'Internal Server Error!' })
  @Delete('/:{id}')
  remove(@Param('id') id: string) {
    return this.orderDetailsService.remove(id);
  }
}
