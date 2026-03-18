import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TimingInterceptor } from './Interceptor/time.interceptor';
import { APP_FILTER, APP_INTERCEPTOR } from '@nestjs/core';
import { PrismaModule } from './prisma/prisma.module';
import { UserModule } from './user/user.module';
import { ProductModule } from './product/product.module';
import { OrderModule } from './order/order.module';
import { CategoryModule } from './category/category.module';
import { OrderDetailsModule } from './order-details/order-details.module';
import { UserService } from './user.service';

@Module({
  imports: [PrismaModule, UserModule, ProductModule, OrderModule, CategoryModule, OrderDetailsModule],
  controllers: [AppController],
  providers: [UserService,AppService,{
    provide: APP_INTERCEPTOR,
    useClass: TimingInterceptor,
  }
],
})
export class AppModule {}
