import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import minioConfig from './config/minio.config';
import typeormConfig from './config/typeorm.config';
import { AuthModule } from './modules/auth/auth.module';
import { BrokerCertificatesModule } from './modules/broker_certificates/broker_certificates.module';
import { BrokersModule } from './modules/brokers/brokers.module';
import { GeographyModule } from './modules/geography/geography.module';
import { MinioClientModule } from './modules/minio-client/minio-client.module';
import { PostCategoriesModule } from './modules/post-categories/post-categories.module';
import { PostsModule } from './modules/posts/posts.module';
import { PropertiesModule } from './modules/properties/properties.module';
import { PropertyOwnersModule } from './modules/property-owners/property-owners.module';
import { ResponseFormatInterceptor } from './modules/shared/interceptor/res.interceptor';
import { SharedModule } from './modules/shared/shared.module';
import { UsersModule } from './modules/users/users.module';
import { ListingDocumentsModule } from './modules/listing-documents/listing-documents.module';
import { UpdateListingHistoriesModule } from './modules/update-listing-histories/update-listing-histories.module';
import { ListingsModule } from './modules/listings/listings.module';
import { ListingMediaModule } from './modules/listing-media/listing-media.module';
import { VerificationModule } from './modules/verification/verification.module';
import { WebConfigModule } from './modules/web-config/web-config.module';
import { FavoritesModule } from './modules/favorites/favorites.module';
import escoApiConfig from './config/esco-api.config';
import { ListingCategoriesModule } from './modules/listing-categories/listing-categories.module';
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
      load: [typeormConfig, minioConfig, escoApiConfig],
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) =>
        configService.get('typeorm')!,
    }),
    EventEmitterModule.forRoot(),
    GeographyModule,
    ListingCategoriesModule,
    UsersModule,
    AuthModule,
    SharedModule,
    PostCategoriesModule,
    PostsModule,
    BrokersModule,
    BrokerCertificatesModule,
    PropertiesModule,
    PropertyOwnersModule,
    MinioClientModule,
    ListingDocumentsModule,
    UpdateListingHistoriesModule,
    ListingsModule,
    ListingMediaModule,
    VerificationModule,
    WebConfigModule,
    FavoritesModule,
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
