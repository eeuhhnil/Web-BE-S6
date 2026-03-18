import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { OrderService } from './order.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { ApiBadRequestResponse, ApiCreatedResponse, ApiInternalServerErrorResponse, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Order } from './entities/order.entity';

@Controller('order')
@ApiTags('order')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @ApiOperation({summary: 'Add new order'})
  @ApiCreatedResponse({description: 'The order has been successfully created'})
  @ApiInternalServerErrorResponse({description: 'Internal Server Error!' })
  @ApiBadRequestResponse({description: 'Bad request!'})
  @Post()
  create(@Body() createOrderDto: CreateOrderDto) {
    return this.orderService.create(createOrderDto);
  }

  @ApiOperation({summary: 'Get all orders]'})
  @ApiOkResponse({description: 'Get all orders successfully!'})
  @ApiInternalServerErrorResponse({description: 'Internal Server Error!' })
  @Get()
  findAll() {
    return this.orderService.findAll();
  }

  @ApiOperation({summary: 'Get order by id'})
  @ApiOkResponse({description: 'Get order by id successfully!', type: Order})
  @ApiInternalServerErrorResponse({description: 'Internal Server Error!' })
  @Get('/:{id}')
  findOne(@Param('id') id: string) {
    return this.orderService.findOne(id);
  }

  @ApiOperation({ summary: 'Update order by id' })
  @ApiOkResponse({ description: 'The order has been successfully updated!' })
  @ApiInternalServerErrorResponse({ description: 'Internal Server Error!' })
  @Patch('/:{id}')
  update(@Param('id') id: string, @Body() updateOrderDto: UpdateOrderDto) {
    return this.orderService.update(id, updateOrderDto);
  }

  @ApiOperation({summary: 'Delete order by id'})
  @ApiOkResponse({description: 'Delete order by id successfully!'})
  @ApiInternalServerErrorResponse({description: 'Internal Server Error!' })
  @Delete('/:{id}')
  remove(@Param('id') id: string) {
    return this.orderService.remove(id);
  }
}
