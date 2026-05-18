import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Service } from './schema/service.schema';
import { CreateServiceDto, UpdateServiceDto } from './dto/service.dto';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import { PaginatedResponseDto } from '../common/dto/paginated-response.dto';

@Injectable()
export class ServicesService {
  constructor(
    @InjectRepository(Service)
    private readonly serviceRepository: Repository<Service>,
    private readonly dataSource: DataSource,
  ) {}

  async findAll(
    pagination: PaginationQueryDto,
  ): Promise<PaginatedResponseDto<Service>> {
    const { page = 1, limit = 20 } = pagination;
    const skip = (page - 1) * limit;

    const [data, total] = await this.serviceRepository.findAndCount({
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

  async findOne(id: number): Promise<Service> {
    const entity = await this.serviceRepository.findOne({ where: { id } });
    if (!entity) {
      throw new NotFoundException(`Service with ID ${id} not found`);
    }
    return entity;
  }

  async create(dto: CreateServiceDto): Promise<Service> {
    const entity = this.serviceRepository.create(dto);
    return this.serviceRepository.save(entity);
  }

  async update(id: number, dto: UpdateServiceDto): Promise<Service> {
    const entity = await this.findOne(id); // throws NotFoundException if missing
    Object.assign(entity, dto);
    return this.serviceRepository.save(entity);
  }

  async remove(id: number): Promise<void> {
    const result = await this.serviceRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Service with ID ${id} not found`);
    }
  }

  async toggleActive(id: number): Promise<Service> {
    await this.serviceRepository
      .createQueryBuilder()
      .update(Service)
      .set({ is_active: () => 'NOT is_active' })
      .where('id = :id', { id })
      .execute();
    return this.findOne(id);
  }

  async reorder(id: number, sort_order: number): Promise<Service> {
    await this.serviceRepository.update(id, { sort_order });
    return this.findOne(id);
  }

  /**
   * Bulk reorder — assigns sort_order based on array position (1-indexed).
   * Executed within a transaction for atomicity.
   */
  async bulkReorder(ids: number[]): Promise<Service[]> {
    if (!ids.length) {
      throw new BadRequestException('ids array must not be empty');
    }

    return this.dataSource.transaction(async (manager) => {
      await Promise.all(
        ids.map((id, i) => manager.update(Service, id, { sort_order: i + 1 })),
      );
      return manager.find(Service, {
        order: { sort_order: 'ASC', id: 'ASC' },
      });
    });
  }

  /**
   * Returns only active services, ordered by sort_order.
   * Used by the public API endpoint.
   */
  async findActive(): Promise<Service[]> {
    return this.serviceRepository.find({
      where: { is_active: true },
      order: { sort_order: 'ASC', id: 'ASC' },
    });
  }
}
