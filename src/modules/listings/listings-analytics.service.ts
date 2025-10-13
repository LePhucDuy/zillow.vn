import { ListingStatus } from '@/shared/enums/listing-status.enum';
import { ListingType } from '@/shared/enums/listing-type.enum';
import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, Repository } from 'typeorm';
import { CountListingsDto } from './dto/request/count-listings.dto';
import { CountListingsStatusResponseDto } from './dto/response/count-listings-status-response-dto';
import { ListingEntity } from './entities/listing.entity';

@Injectable()
export class ListingsAnalyticsService {
  constructor(
    @InjectRepository(ListingEntity)
    private readonly listingRepository: Repository<ListingEntity>,
  ) {}

  async countListingsByTimes({
    month,
    year,
  }: CountListingsDto): Promise<CountListingsStatusResponseDto> {
    if (year === undefined || isNaN(year)) {
      throw new BadRequestException('Năm không hợp lệ.');
    }

    const now = new Date();
    const currentYear = now.getFullYear();

    const endMonth = month
      ? month
      : currentYear === year
        ? now.getMonth() + 1
        : 12;

    const months = month
      ? [month]
      : Array.from({ length: endMonth }, (_, i) => i + 1);

    const monthDetail = await Promise.all(
      months.map(async (m) => {
        const start = new Date(year, m - 1, 1, 0, 0, 0);
        const end = new Date(year, m, 0, 23, 59, 59, 999);

        const baseWhere = {
          createdAt: Between(start, end),
        };

        const [monthTotal, pending, approved, rejected] = await Promise.all([
          this.listingRepository.count({ where: baseWhere }),
          this.listingRepository.count({
            where: { ...baseWhere, status: ListingStatus.PENDING },
          }),
          this.listingRepository.count({
            where: { ...baseWhere, status: ListingStatus.APPROVED },
          }),
          this.listingRepository.count({
            where: { ...baseWhere, status: ListingStatus.REJECTED },
          }),
        ]);

        return { month: m, pending, approved, rejected, monthTotal };
      }),
    );

    const allTotal = await this.listingRepository.count({});

    return {
      allTotal,
      monthDetail,
    };
  }

  async getTotalListingsCount(userId?: number) {
    const where = userId ? { userId } : {};
    const total = await this.listingRepository.count({ where });
    const approvedCount = await this.listingRepository.count({
      where: { ...where, status: ListingStatus.APPROVED },
    });

    return {
      total,
      approvedCount,
      otherCount: total - approvedCount,
    };
  }

  async getPriceHistories(listingId: number, listingType: ListingType) {
    const listing = await this.listingRepository.findOne({
      where: { id: listingId },
      relations: ['property'],
    });

    const query = `
      select
        p.unique_identifier as sheet_plot,
        extract(year from l.updated_at) as year,
        round (
          AVG(
            case
              when l.price_unit = 'billion' then l.price * 1000
              when l.price_unit = 'million_per_m2' then (l.price * p.area) 
              else l.price
            end
          )::numeric, 2
        ) as avg_price
      from
        properties p
      inner join 
        listings l on
        l.property_id = p.id
      where
        l.status = 'approved'
        and l.listing_type = '${listingType}'
        and p.unique_identifier = '${listing?.property.uniqueIdentifier}'
      group by
        p.unique_identifier,
        year
      order by
        year,
        sheet_plot
    `;
    const result = await this.listingRepository.query(query);
    return result;
  }
}
