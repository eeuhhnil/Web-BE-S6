import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { CategoryService } from './category.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { ApiBadRequestResponse, ApiCreatedResponse, ApiInternalServerErrorResponse, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Category } from './entities/category.entity';

@Controller('category')
@ApiTags('category')
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @ApiOperation({summary: 'Add new category'})
  @ApiCreatedResponse({description: 'The category has been successfully created'})
  @ApiInternalServerErrorResponse({description: 'Internal Server Error!' })
  @ApiBadRequestResponse({description: 'Bad request!'})
  @Post()
  create(@Body() createCategoryDto: CreateCategoryDto) {
    return this.categoryService.create(createCategoryDto);
  }

  @ApiOperation({summary: 'Get all categories]'})
  @ApiOkResponse({description: 'Get all categories successfully!'})
  @ApiInternalServerErrorResponse({description: 'Internal Server Error!' })
  @Get()
  findAll() {
    return this.categoryService.findAll();
  }

  @ApiOperation({summary: 'Get category by id'})
  @ApiOkResponse({description: 'Get category by id successfully!', type: Category})
  @ApiInternalServerErrorResponse({description: 'Internal Server Error!' })
  @Get('/:{id}')
  findOne(@Param('id') id: string) {
    return this.categoryService.findOne(id);
  }

  @ApiOperation({ summary: 'Update category detail by id' })
  @ApiOkResponse({ description: 'The category has been successfully updated!' })
  @ApiInternalServerErrorResponse({ description: 'Internal Server Error!' })
  @Patch('/:{id}')
  update(@Param('id') id: string, @Body() updateCategoryDto: UpdateCategoryDto) {
    return this.categoryService.update(id, updateCategoryDto);
  }

  @ApiOperation({summary: 'Delete category by id'})
  @ApiOkResponse({description: 'Delete category by id successfully!'})
  @ApiInternalServerErrorResponse({description: 'Internal Server Error!' })
  @Delete('/:{id}')
  remove(@Param('id') id: string) {
    return this.categoryService.remove(id);
  }
}
