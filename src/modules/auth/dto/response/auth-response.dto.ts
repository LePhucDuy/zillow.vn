import { UserResponseDto } from '@/modules/users/dto/response/user-response.dto';

export class AuthResponseDto {
  token: string;
  user: UserResponseDto;
}
