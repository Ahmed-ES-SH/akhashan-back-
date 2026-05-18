import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { StatItem } from './schema/stat-item.schema';
import { CreateStatItemDto, UpdateStatItemDto } from './dto/stat-item.dto';

@Injectable()
export class StatItemsService {
  constructor(
    @InjectRepository(StatItem)
    private readonly statItemRepository: Repository<StatItem>,
    private readonly dataSource: DataSource,
  ) {}

  async findAll(): Promise<StatItem[]> {
    return this.statItemRepository.find({
      order: { sort_order: 'ASC', id: 'ASC' },
    });
  }

  async findOne(id: number): Promise<StatItem> {
    const entity = await this.statItemRepository.findOne({ where: { id } });
    if (!entity) {
      throw new NotFoundException(`StatItem with ID ${id} not found`);
    }
    return entity;
  }

  async create(dto: CreateStatItemDto): Promise<StatItem> {
    const entity = this.statItemRepository.create(dto);
    return this.statItemRepository.save(entity);
  }

  async update(id: number, dto: UpdateStatItemDto): Promise<StatItem> {
    await this.statItemRepository.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const result = await this.statItemRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`StatItem with ID ${id} not found`);
    }
  }

  async reorder(id: number, sort_order: number): Promise<StatItem> {
    await this.statItemRepository.update(id, { sort_order });
    return this.findOne(id);
  }

  /**
   * Bulk reorder — assigns sort_order based on array position (1-indexed).
   * Executed within a transaction for atomicity.
   */
  async bulkReorder(ids: number[]): Promise<StatItem[]> {
    if (!ids.length) {
      throw new BadRequestException('ids array must not be empty');
    }

    return this.dataSource.transaction(async (manager) => {
      for (let i = 0; i < ids.length; i++) {
        await manager.update(StatItem, ids[i], { sort_order: i + 1 });
      }
      // Return all items in their new order
      return manager.find(StatItem, {
        order: { sort_order: 'ASC', id: 'ASC' },
      });
    });
  }
}
