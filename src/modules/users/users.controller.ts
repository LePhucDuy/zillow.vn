import { Body, Controller, Get, Param, Patch } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { UpdateUserDto } from './dto/request/update-user.dto';
import { UsersService } from './users.service';

@Controller({
  path: 'users',
  version: '1',
})
@ApiTags('Users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(+id, updateUserDto);
  }

  @Get('/verify-owner/:cccd')
  findOneById(@Param('cccd') cccd: string) {
    return this.usersService.findUserByCitizenId(cccd);
  }

  @Get('/verify-owners/:propertyId')
  findAllByPropertyId(@Param('propertyId') propertyId: number) {
    return this.usersService.findUsersByProperty(propertyId);
  }
}
