import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ForgotPasswordOtp } from './entities/forgot-password.entity';
import { ForgotPasswordService } from './forgot-password.service';
import { ForgotPasswordController } from './forgot-password.controller';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [TypeOrmModule.forFeature([ForgotPasswordOtp]), UsersModule],
  providers: [ForgotPasswordService],
  exports: [ForgotPasswordService],
  controllers: [ForgotPasswordController],
})
export class ForgotPasswordModule {}
