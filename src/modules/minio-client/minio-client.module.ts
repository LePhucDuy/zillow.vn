import { Global, Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestMinioModule } from 'nestjs-minio/dist/nest-minio.module';
import { MinioClientService } from './minio-client.service';
import { MinioClientController } from './minio-client.controller';

@Global()
@Module({
  imports: [
    NestMinioModule.registerAsync({
      isGlobal: true,
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        endPoint: configService.get('minio').endPoint,
        port: configService.get('minio').port,
        useSSL: configService.get('minio').useSSL,
        accessKey: configService.get('minio').accessKey,
        secretKey: configService.get('minio').secretKey,
      }),
    }),
  ],
  providers: [MinioClientService],
  exports: [MinioClientService],
  controllers: [MinioClientController],
})
export class MinioClientModule {}
