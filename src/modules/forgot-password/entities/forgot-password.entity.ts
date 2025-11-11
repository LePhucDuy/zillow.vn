import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({
  name: 'forgot_password_otp',
})
export class ForgotPasswordOtp {
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true })
  id: number;

  @Column({ type: 'int', unsigned: true, unique: true, name: 'user_id' })
  userId: number;

  @Column({ type: 'varchar', length: 10, name: 'otp_code' })
  otpCode: string;

  @Column({ type: 'timestamp', name: 'expires_at' })
  expiresAt: Date;
}
