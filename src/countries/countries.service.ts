import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Country } from './schema/country.schema';
import { CreateCountryDto, UpdateCountryDto } from './dto/country.dto';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import { PaginatedResponseDto } from '../common/dto/paginated-response.dto';

@Injectable()
export class CountriesService {
  constructor(
    @InjectRepository(Country)
    private readonly countryRepository: Repository<Country>,
    private readonly dataSource: DataSource,
  ) {}

  async findAll(
    pagination: PaginationQueryDto,
  ): Promise<PaginatedResponseDto<Country>> {
    const { page = 1, limit = 20 } = pagination;
    const skip = (page - 1) * limit;

    const [data, total] = await this.countryRepository.findAndCount({
      order: { sort_order: 'ASC', id: 'ASC' },
      skip,
      take: limit,
    });

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: number): Promise<Country> {
    const entity = await this.countryRepository.findOne({ where: { id } });
    if (!entity) {
      throw new NotFoundException(`Country with ID ${id} not found`);
    }
    return entity;
  }

  async create(dto: CreateCountryDto): Promise<Country> {
    const entity = this.countryRepository.create(dto);
    return this.countryRepository.save(entity);
  }

  async update(id: number, dto: UpdateCountryDto): Promise<Country> {
    await this.countryRepository.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const result = await this.countryRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Country with ID ${id} not found`);
    }
  }

  async toggleActive(id: number): Promise<Country> {
    const entity = await this.findOne(id);
    entity.is_active = !entity.is_active;
    return this.countryRepository.save(entity);
  }

  async reorder(id: number, sort_order: number): Promise<Country> {
    await this.countryRepository.update(id, { sort_order });
    return this.findOne(id);
  }

  /**
   * Bulk reorder — assigns sort_order based on array position (1-indexed).
   * Executed within a transaction for atomicity.
   */
  async bulkReorder(ids: number[]): Promise<Country[]> {
    if (!ids.length) {
      throw new BadRequestException('ids array must not be empty');
    }

    return this.dataSource.transaction(async (manager) => {
      for (let i = 0; i < ids.length; i++) {
        await manager.update(Country, ids[i], { sort_order: i + 1 });
      }
      return manager.find(Country, {
        order: { sort_order: 'ASC', id: 'ASC' },
      });
    });
  }

  /**
   * Returns only active countries, ordered by sort_order.
   * Used by the public API endpoint.
   */
  async findActive(locale: 'en' | 'ar'): Promise<Country[]> {
    return this.countryRepository.find({
      where: { is_active: true },
      order: { sort_order: 'ASC', id: 'ASC' },
    });
  }
}
