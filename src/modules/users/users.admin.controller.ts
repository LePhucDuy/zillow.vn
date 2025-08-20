import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Query,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/request/create-user.dto';
import { UpdateUserDto } from './dto/request/update-user.dto';
import { UserResponseDto } from './dto/response/user-response.dto';
import { Public, Roles } from '../shared/constant/meta-data';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiTags } from '@nestjs/swagger';
import { UserRole } from '@/shared/enums/user.enum';
import { Gender } from '@/shared/enums/gender.enum';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { PaginationQueryDto } from '../shared/dto/pagination-query.dto';
import { BrokersService } from '../brokers/brokers.service';

@Controller({
  path: 'admin/users',
  version: '1',
})
@ApiTags('[ADMIN] Users')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
export class UsersAdminController {
  constructor(
    private readonly usersService: UsersService,
    private readonly brokersService: BrokersService,
  ) {}

  @Post()
  @Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.MODERATOR)
  create(@Body() createUserDto: CreateUserDto): Promise<UserResponseDto> {
    return this.usersService.create(createUserDto);
  }

  @Post('create-super-admin')
  @Public()
  @ApiOperation({ summary: 'Create super admin (one-time setup)' })
  async createSuperAdmin(): Promise<UserResponseDto> {
    const superAdminEmail = 'super_admin@yopmail.com';
    const existingUser = await this.usersService.findOne({
      where: { email: superAdminEmail },
    });

    if (existingUser) return existingUser;

    const input: CreateUserDto = {
      email: superAdminEmail,
      phone: '0987654321',
      password: 'Zillow@123',
      role: UserRole.SUPER_ADMIN,
      fullName: 'Super Admin',
      gender: Gender.MALE,
    };

    return this.usersService.create(input);
  }

  @Get()
  @Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.MODERATOR)
  findAll(@Query() paginationQuery: PaginationQueryDto) {
    return this.usersService.findAll(paginationQuery);
  }

  @Patch(':id')
  @Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.MODERATOR)
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(+id, updateUserDto);
  }

  @Delete(':id')
  @Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.MODERATOR)
  remove(@Param('id') id: string) {
    return this.usersService.remove(+id);
  }

  @Patch('approve/:brokerId')
  @Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.MODERATOR)
  approve(@Param('brokerId') brokerId: number) {
    return this.brokersService.approve(brokerId);
  }

  @Patch('reject/:brokerId')
  @Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.MODERATOR)
  reject(@Param('brokerId') brokerId: number) {
    return this.brokersService.reject(brokerId);
  }
}
