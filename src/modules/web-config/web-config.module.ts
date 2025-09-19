import { Module } from '@nestjs/common';
import { WebConfigService } from './web-config.service';
import { WebConfigController } from './web-config.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { WebConfigEntity } from './entities/web-config.entity';
import { WebConfigAdminController } from './web-config.admin.controller';

@Module({
  imports: [TypeOrmModule.forFeature([WebConfigEntity])],
  controllers: [WebConfigController, WebConfigAdminController],
  providers: [WebConfigService],
  exports: [WebConfigService],
})
export class WebConfigModule {}
