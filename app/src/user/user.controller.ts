import { Controller, Get, Post, Body, Patch, Param, Delete, ForbiddenException, UseFilters, NotFoundException, BadRequestException, HttpStatus, Query } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ApiBadRequestResponse, ApiCreatedResponse, ApiInternalServerErrorResponse, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';

@Controller('user')
@ApiTags('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @ApiOperation({summary: 'Add new user'})
  @ApiCreatedResponse({description: 'The user has been successfully created'})
  @ApiInternalServerErrorResponse({description: 'Internal Server Error!' })
  @ApiBadRequestResponse({description: 'Bad request!'})
  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  @ApiOperation({summary: 'Get all users'})
  @ApiOkResponse({description: 'Get all users successfully!'})
  @ApiInternalServerErrorResponse({description: 'Internal Server Error!' })
  @Get()
  findAll() {
    return this.userService.findAll();
  }

  @ApiOperation({summary: 'Get user by id'})
  @ApiOkResponse({description: 'Get user by id successfully!'})
  @ApiInternalServerErrorResponse({description: 'Internal Server Error!' })
  @Get('/:{id}') 
  findOne(@Param('id') id: string) {
    return this.userService.findOne(id);
  }

  @ApiOperation({ summary: 'Update user by id' })
  @ApiOkResponse({ description: 'The user has been successfully updated!' })
  @ApiInternalServerErrorResponse({ description: 'Internal Server Error!' })
  @Patch('/:{id}')
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.userService.update(id, updateUserDto);
  }

  @ApiOperation({summary: 'Delete user by id'})
  @ApiOkResponse({description: 'Delete user by id successfully!'})
  @ApiInternalServerErrorResponse({description: 'Internal Server Error!' })
  @Delete('/:{id}')
  remove(@Param('id') id: string) {
    return this.userService.remove(id);
  }
}
