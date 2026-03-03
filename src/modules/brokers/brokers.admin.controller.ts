import { BrokerType } from '@/shared/enums/broker-type.enum';
import { UserRole } from '@/shared/enums/user.enum';
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { BrokerCertificatesService } from '../broker_certificates/broker_certificates.service';
import { MinioClientService } from '../minio-client/minio-client.service';
import { Roles } from '../shared/constant/meta-data';
import { PaginationQueryDto } from '../shared/dto/pagination-query.dto';
import { BrokersService } from './brokers.service';
import { UpdateBrokerDto } from './dto/request/update-broker.dto';

@Controller({
  path: 'admin/brokers',
  version: '1',
})
@ApiBearerAuth()
@ApiTags('ADMIN_Brokers')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN, UserRole.SUPER_ADMIN, UserRole.MODERATOR)
export class BrokersAdminController {
  constructor(
    private readonly brokersService: BrokersService,
    private readonly brokerCertificatesService: BrokerCertificatesService,
    private readonly minioClientService: MinioClientService,
  ) {}

  @Get()
  async paginate(@Query() paginationQuery: PaginationQueryDto) {
    return await this.brokersService.paginate(paginationQuery);
  }

  @Patch(':id')
  async update(
    @Param('id') id: number,
    @Body() updateBrokerDto: UpdateBrokerDto,
  ) {
    if (updateBrokerDto.brokerType === BrokerType.INDIVIDUAL) {
      return await this.brokersService.updateIndividualBroker(
        id,
        updateBrokerDto,
      );
    }
    return await this.brokersService.updateEnterpriseBroker(
      id,
      updateBrokerDto,
    );
  }

  @Delete(':id')
  async remove(@Param('id') id: number) {
    return await this.brokersService.remove(id);
  }

  @Get(':id/certificates')
  async findCertificates(@Param('id') id: number) {
    const result = await this.brokerCertificatesService.findByBrokerId(id);
    // const transformedResult = await Promise.all(
    //   result.map(async (cert) => {
    //     const presignedUrl = await this.minioClientService.getPresignedUrl(
    //       cert.url,
    //     );
    //     return {
    //       ...cert,
    //       url: presignedUrl,
    //     };
    //   }),
    // );

    // return transformedResult;
    return result;
  }
}
