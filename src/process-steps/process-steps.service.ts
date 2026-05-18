import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { ProcessStep } from './schema/process-step.schema';
import {
  CreateProcessStepDto,
  UpdateProcessStepDto,
} from './dto/process-step.dto';

@Injectable()
export class ProcessStepsService {
  constructor(
    @InjectRepository(ProcessStep)
    private readonly processStepRepository: Repository<ProcessStep>,
    private readonly dataSource: DataSource,
  ) {}

  async findAll(): Promise<ProcessStep[]> {
    return this.processStepRepository.find({
      order: { sort_order: 'ASC', id: 'ASC' },
    });
  }

  async findOne(id: number): Promise<ProcessStep> {
    const entity = await this.processStepRepository.findOne({ where: { id } });
    if (!entity) {
      throw new NotFoundException(`ProcessStep with ID ${id} not found`);
    }
    return entity;
  }

  async create(dto: CreateProcessStepDto): Promise<ProcessStep> {
    const entity = this.processStepRepository.create(dto);
    return this.processStepRepository.save(entity);
  }

  async update(id: number, dto: UpdateProcessStepDto): Promise<ProcessStep> {
    await this.processStepRepository.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const result = await this.processStepRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`ProcessStep with ID ${id} not found`);
    }
  }

  async reorder(id: number, sort_order: number): Promise<ProcessStep> {
    await this.processStepRepository.update(id, { sort_order });
    return this.findOne(id);
  }

  /**
   * Bulk reorder — assigns sort_order based on array position (1-indexed).
   * Executed within a transaction for atomicity.
   */
  async bulkReorder(ids: number[]): Promise<ProcessStep[]> {
    if (!ids.length) {
      throw new BadRequestException('ids array must not be empty');
    }

    return this.dataSource.transaction(async (manager) => {
      for (let i = 0; i < ids.length; i++) {
        await manager.update(ProcessStep, ids[i], { sort_order: i + 1 });
      }
      return manager.find(ProcessStep, {
        order: { sort_order: 'ASC', id: 'ASC' },
      });
    });
  }
}
