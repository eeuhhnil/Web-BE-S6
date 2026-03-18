import { Body, Controller, Get, Post, Render, Redirect, Res, UseInterceptors } from '@nestjs/common';
import { AppService } from './app.service';
import { title } from 'process';
import { UserService } from './user.service';
import { Response } from 'express';
import { TimingInterceptor } from './Interceptor/time.interceptor';
import { ApiTags } from '@nestjs/swagger';

@Controller()
@UseInterceptors(TimingInterceptor)
@ApiTags('app')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService,
     private readonly userService: UserService,
  ) { }

  @Post('login')
  @Redirect('/')
  login(@Body() body: { username: string }) {
    const { username } = body;
    this.userService.setUsername(username);
  }


  @Get('/')
  @Render('content/index')
  getIndex() {
    const username = this.userService.getUsername();
    return { tittle: 'Index page!', username: username };
  }
  @Get('brand')
  @Render('content/brand')
  getBrand() {
    const username = this.userService.getUsername();
    return { tittle: 'Brand page!', username: username };
  }

  @Get('size')
  @Render('content/size')
  getSize() {
    const username = this.userService.getUsername();
    return { tittle: 'Size page!', username: username };
  }

  @Get('price')
  @Render('content/price')
  getPrice() {
    const username = this.userService.getUsername();
    return { tittle: 'Price page!', username: username };
  }
  @Get('login')
  @Render('content/login')
  getLogin() {
    this.userService.setUsername(null);
    return { tittle: 'Login page!' };
  }

}

