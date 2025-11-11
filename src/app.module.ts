import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import escoApiConfig from './config/esco-api.config';
import minioConfig from './config/minio.config';
import typeormConfig from './config/typeorm.config';
import { AdminAnalyticsModule } from './modules/admin-analytics/admin-analytics.module';
import { AuthModule } from './modules/auth/auth.module';
import { BrokerCertificatesModule } from './modules/broker_certificates/broker_certificates.module';
import { BrokersModule } from './modules/brokers/brokers.module';
import { FavoritesModule } from './modules/favorites/favorites.module';
import { GeographyModule } from './modules/geography/geography.module';
import { LandAppraisalManagementModule } from './modules/land-appraisal-management/land-appraisal-management.module';
import { ListingCategoriesModule } from './modules/listing-categories/listing-categories.module';
import { ListingDocumentsModule } from './modules/listing-documents/listing-documents.module';
import { ListingMediaModule } from './modules/listing-media/listing-media.module';
import { ListingSnapshotsModule } from './modules/listing-snapshots/listing-snapshots.module';
import { ListingsModule } from './modules/listings/listings.module';
import { MinioClientModule } from './modules/minio-client/minio-client.module';
import { NotificationModule } from './modules/notification/notification.module';
import { PostCategoriesModule } from './modules/post-categories/post-categories.module';
import { PostsModule } from './modules/posts/posts.module';
import { PropertiesModule } from './modules/properties/properties.module';
import { PropertyOwnersModule } from './modules/property-owners/property-owners.module';
import { ResponseFormatInterceptor } from './modules/shared/interceptor/res.interceptor';
import { SharedModule } from './modules/shared/shared.module';
import { SupportTicketsModule } from './modules/support_tickets/support-tickets.module';
import { UserAnalyticsModule } from './modules/user-analytics/user-analytics.module';
import { UsersModule } from './modules/users/users.module';
import { VerificationModule } from './modules/verification/verification.module';
import { WebConfigModule } from './modules/web-config/web-config.module';
import { PublicAnalyticsModule } from './modules/public-analytics/public-analytics.module';
import { VdtModule } from './modules/vdt/vdt.module';
import { MediaModule } from './modules/media/media.module';
import { ChatModule } from './modules/chat/chat.module';
import { ReferralModule } from './modules/referral/referral.module';
import { PointWalletsModule } from './modules/point-wallets/point-wallets.module';
import { ServiceFeesModule } from './modules/service-fees/service-fees.module';
import { BrokerProfilesModule } from './modules/broker-profiles/broker-profiles.module';
import { BrokerFavoritesModule } from './modules/broker-favorites/broker-favorites.module';
import { ForgotPasswordModule } from './modules/forgot-password/forgot-password.module';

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
    ListingSnapshotsModule,
    ListingsModule,
    ListingMediaModule,
    VerificationModule,
    WebConfigModule,
    FavoritesModule,
    NotificationModule,
    SupportTicketsModule,
    UserAnalyticsModule,
    AdminAnalyticsModule,
    LandAppraisalManagementModule,
    VdtModule,
    PublicAnalyticsModule,
    MediaModule,
    ChatModule,
    ReferralModule,
    PointWalletsModule,
    ServiceFeesModule,
    BrokerProfilesModule,
    BrokerFavoritesModule,
    ForgotPasswordModule,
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
