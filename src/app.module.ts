import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import typeormConfig from './config/typeorm.config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GeographyModule } from './modules/geography/geography.module';
import { ResponseFormatInterceptor } from './modules/shared/interceptor/res.interceptor';
import { PropertyTypeModule } from './modules/property-types/property-types.module';
import { UsersModule } from './modules/users/users.module';
import { AuthModule } from './modules/auth/auth.module';
import { SharedModule } from './modules/shared/shared.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
      load: [typeormConfig],
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) =>
        configService.get('typeorm')!,
    }),
    GeographyModule,
    PropertyTypeModule,
    UsersModule,
    AuthModule,
    SharedModule
  ],
  controllers: [AppController],
  providers: [
    AppService,
    ResponseFormatInterceptor,
    {
      provide: 'APP_INTERCEPTOR',
      useClass: ResponseFormatInterceptor,
    },
  ],
})
export class AppModule {}
