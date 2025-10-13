import { ListingStatus } from '@/shared/enums/listing-status.enum';
import { ListingType } from '@/shared/enums/listing-type.enum';
import { PriceUnit } from '@/shared/enums/price-unit.enun';
import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CountListingsDto } from './dto/request/count-listings.dto';
import { ListingsAnalyticsPriceDto } from './dto/request/listing-analytics-price.dto';
import { CountListingsStatusResponseDto } from './dto/response/count-listings-status-response-dto';
import { ListingAnalyticsPriceResponseDto } from './dto/response/listing-analytics-price-response.dto';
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

    const endMonth = month ?? (currentYear === year ? now.getMonth() + 1 : 12);

    const query = this.listingRepository
      .createQueryBuilder('listing')
      .select('EXTRACT(MONTH FROM listing.createdAt)', 'month')
      .addSelect(
        `SUM(CASE WHEN listing.status = :pending THEN 1 ELSE 0 END)`,
        'pending',
      )
      .addSelect(
        `SUM(CASE WHEN listing.status = :approved THEN 1 ELSE 0 END)`,
        'approved',
      )
      .addSelect(
        `SUM(CASE WHEN listing.status = :rejected THEN 1 ELSE 0 END)`,
        'rejected',
      )
      .addSelect('COUNT(*)', 'monthTotal')
      .where('EXTRACT(YEAR FROM listing.createdAt) = :year', { year })
      .andWhere('EXTRACT(MONTH FROM listing.createdAt) <= :endMonth', {
        endMonth,
      })
      .setParameters({
        pending: ListingStatus.PENDING,
        approved: ListingStatus.APPROVED,
        rejected: ListingStatus.REJECTED,
      })
      .groupBy('month')
      .orderBy('month', 'ASC');

    const rawResult = await query.getRawMany();

    const months = month
      ? [month]
      : Array.from({ length: endMonth }, (_, i) => i + 1);

    const monthDetail = months.map((m) => {
      const found = rawResult.find((r) => Number(r.month) === m);
      return {
        month: m,
        pending: found ? Number(found.pending) : 0,
        approved: found ? Number(found.approved) : 0,
        rejected: found ? Number(found.rejected) : 0,
        monthTotal: found ? Number(found.monthtotal) : 0,
      };
    });

    const allTotal = await this.listingRepository.count();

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

  async getListingsPriceAnalysis(
    filter: ListingsAnalyticsPriceDto,
  ): Promise<ListingAnalyticsPriceResponseDto> {
    const { year, provinceCode, wardCode } = filter;

    const query = this.listingRepository
      .createQueryBuilder('listing')
      .leftJoin('listing.property', 'property')
      .select([
        'EXTRACT(MONTH FROM listing.updatedAt) AS month',
        `
        AVG(
          CASE
            WHEN listing.price_unit = :million THEN listing.price
            WHEN listing.price_unit = :billion THEN listing.price * 1000
            WHEN listing.price_unit = :million_per_m2 THEN listing.price * property.area
            ELSE listing.price
          END
        )::numeric AS avgPrice
        `,
      ])
      .where('listing.status = :status', { status: ListingStatus.APPROVED })
      .andWhere('listing.listingType = :type', { type: ListingType.SALE })
      .andWhere('EXTRACT(YEAR FROM listing.updatedAt) = :year', { year })

      .setParameters({
        million: PriceUnit.MILLION,
        billion: PriceUnit.BILLION,
        million_per_m2: PriceUnit.MILLION_PER_M2,
      })
      .groupBy('month')
      .orderBy('month', 'ASC');

    if (provinceCode) {
      query.andWhere('property.province_code = :provinceCode', {
        provinceCode,
      });
    }

    if (wardCode) {
      query.andWhere('property.ward_code = :wardCode', { wardCode });
    }

    const rawResult = await query.getRawMany();

    const monthDetail = Array.from({ length: 12 }, (_, i) => {
      const month = i + 1;
      const found = rawResult.find((r) => Number(r.month) === month);
      return {
        month,
        avgPrice: found ? Number(found.avgprice ?? 0) : 0,
      };
    });

    return { year, monthDetail };
  }
}
