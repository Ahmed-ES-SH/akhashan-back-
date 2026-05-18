import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { HostingConfig } from './schema/hosting-config.schema';
import { CreateHostingConfigDto } from './dto/create-hosting-config.dto';
import { UpdateHostingConfigDto } from './dto/update-hosting-config.dto';

@Injectable()
export class HostingConfigService {
  constructor(
    @InjectRepository(HostingConfig)
    private readonly hostingConfigRepo: Repository<HostingConfig>,
  ) {}

  async findOne(): Promise<HostingConfig> {
    const config = await this.hostingConfigRepo.findOne({ where: { id: 1 } });
    if (!config) {
      throw new NotFoundException('Hosting configuration not found. Call the seed endpoint first.');
    }
    return config;
  }

  async create(dto: CreateHostingConfigDto): Promise<HostingConfig> {
    const existing = await this.hostingConfigRepo.findOne({ where: { id: 1 } });
    if (existing) {
      return existing;
    }

    const config = this.hostingConfigRepo.create({
      id: 1,
      expiration_date: new Date(dto.expiration_date),
      is_active: dto.is_active ?? true,
    });
    return this.hostingConfigRepo.save(config);
  }

  async update(dto: UpdateHostingConfigDto): Promise<HostingConfig> {
    const config = await this.findOne();

    // If expiration_date is being updated, reset last_notified_at
    // so the notification cycle restarts for the new date
    if (dto.expiration_date) {
      config.expiration_date = new Date(dto.expiration_date);
      config.last_notified_at = undefined;
    }

    if (dto.is_active !== undefined) {
      config.is_active = dto.is_active;
    }

    return this.hostingConfigRepo.save(config);
  }

  /**
   * Seed a default hosting config if none exists.
   * Sets expiration to 30 days from now.
   */
  async seed(): Promise<HostingConfig> {
    const existing = await this.hostingConfigRepo.findOne({ where: { id: 1 } });
    if (existing) {
      return existing;
    }

    const defaultExpiration = new Date();
    defaultExpiration.setDate(defaultExpiration.getDate() + 30);

    const config = this.hostingConfigRepo.create({
      id: 1,
      expiration_date: defaultExpiration,
      is_active: true,
    });
    return this.hostingConfigRepo.save(config);
  }

  /**
   * Get the active hosting config for the cron job.
   * Returns null if no config exists or is inactive.
   */
  async getActiveConfig(): Promise<HostingConfig | null> {
    const config = await this.hostingConfigRepo.findOne({ where: { id: 1 } });
    if (!config || !config.is_active) {
      return null;
    }
    return config;
  }

  /**
   * Mark that a notification was sent at the current time.
   */
  async markNotified(config: HostingConfig): Promise<void> {
    config.last_notified_at = new Date();
    await this.hostingConfigRepo.save(config);
  }
}
