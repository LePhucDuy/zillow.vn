import { Gender } from '@/shared/enums/gender.enum';
import { UserRole } from '@/shared/enums/user.enum';
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiBody, ApiOperation, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { BrokersService } from '../brokers/brokers.service';
import { Public, Roles } from '../shared/constant/meta-data';
import { PaginationQueryDto } from '../shared/dto/pagination-query.dto';
import { CountUserDto } from './dto/request/analytics.dto';
import { BrokerRejectedDto } from './dto/request/broker-rejected.dto';
import { CreateUserDto } from './dto/request/create-user.dto';
import { UpdateUserDto } from './dto/request/update-user.dto';
import { CountUserResponseDto } from './dto/response/count-users.response.dto';
import { UserResponseDto } from './dto/response/user-response.dto';
import { UsersService } from './users.service';

@Controller({
  path: 'admin/users',
  version: '1',
})
@ApiTags('[ADMIN] Users')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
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

  @Get('user-count')
  @Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.MODERATOR)
  userCount(
    @Query() analyticsDto: CountUserDto,
  ): Promise<CountUserResponseDto[]> {
    return this.usersService.userCount(analyticsDto);
  }

  @Get()
  @Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.MODERATOR)
  findAll(@Query() paginationQuery: PaginationQueryDto) {
    return this.usersService.findAll(paginationQuery);
  }

  @Get(':id')
  @Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.MODERATOR)
  findOneById(@Param('id') id: string) {
    return this.usersService.findOneById(+id);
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

  @Patch(':id/mark-broker-approved')
  @Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.MODERATOR)
  async approve(@Param('id') id: number) {
    const broker = await this.brokersService.findOneByUserId(id);
    return this.brokersService.approve(broker.id);
  }

  @Patch(':id/mark-broker-rejected')
  @Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.MODERATOR)
  @ApiBody({
    type: BrokerRejectedDto,
  })
  async reject(@Param('id') id: number, @Body() input: BrokerRejectedDto) {
    const broker = await this.brokersService.findOneByUserId(id);
    return this.brokersService.reject(broker.id, input.rejectedReason || '');
  }
}
