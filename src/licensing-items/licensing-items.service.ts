import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { LicensingItem } from './schema/licensing-item.schema';
import {
  CreateLicensingItemDto,
  UpdateLicensingItemDto,
} from './dto/licensing-item.dto';

@Injectable()
export class LicensingItemsService {
  constructor(
    @InjectRepository(LicensingItem)
    private readonly licensingItemRepository: Repository<LicensingItem>,
    private readonly dataSource: DataSource,
  ) {}

  async findAll(): Promise<LicensingItem[]> {
    return this.licensingItemRepository.find({
      order: { sort_order: 'ASC', id: 'ASC' },
    });
  }

  async findOne(id: number): Promise<LicensingItem> {
    const entity = await this.licensingItemRepository.findOne({
      where: { id },
    });
    if (!entity) {
      throw new NotFoundException(`LicensingItem with ID ${id} not found`);
    }
    return entity;
  }

  async create(dto: CreateLicensingItemDto): Promise<LicensingItem> {
    const entity = this.licensingItemRepository.create(dto);
    return this.licensingItemRepository.save(entity);
  }

  async update(
    id: number,
    dto: UpdateLicensingItemDto,
  ): Promise<LicensingItem> {
    await this.licensingItemRepository.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const result = await this.licensingItemRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`LicensingItem with ID ${id} not found`);
    }
  }

  async reorder(id: number, sort_order: number): Promise<LicensingItem> {
    await this.licensingItemRepository.update(id, { sort_order });
    return this.findOne(id);
  }

  /**
   * Bulk reorder — assigns sort_order based on array position (1-indexed).
   * Executed within a transaction for atomicity.
   */
  async bulkReorder(ids: number[]): Promise<LicensingItem[]> {
    if (!ids.length) {
      throw new BadRequestException('ids array must not be empty');
    }

    return this.dataSource.transaction(async (manager) => {
      for (let i = 0; i < ids.length; i++) {
        await manager.update(LicensingItem, ids[i], { sort_order: i + 1 });
      }
      return manager.find(LicensingItem, {
        order: { sort_order: 'ASC', id: 'ASC' },
      });
    });
  }
}
