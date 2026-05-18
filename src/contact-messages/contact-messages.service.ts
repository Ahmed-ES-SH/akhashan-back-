import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  ContactMessage,
  ContactMessageStatus,
} from './schema/contact-message.schema';
import {
  CreateContactMessageDto,
  StatusUpdateDto,
} from './dto/contact-message.dto';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import { PaginatedResponseDto } from '../common/dto/paginated-response.dto';
import { MailService } from '../mail/mail.service';

@Injectable()
export class ContactMessagesService {
  private readonly logger = new Logger(ContactMessagesService.name);

  constructor(
    @InjectRepository(ContactMessage)
    private readonly contactMessageRepository: Repository<ContactMessage>,
    private readonly mailService: MailService,
  ) {}

  async findAll(
    pagination: PaginationQueryDto,
    status?: ContactMessageStatus,
  ): Promise<PaginatedResponseDto<ContactMessage>> {
    const { page = 1, limit = 20 } = pagination;
    const skip = (page - 1) * limit;

    const where = status ? { status } : undefined;

    const [data, total] = await this.contactMessageRepository.findAndCount({
      where,
      order: { createdAt: 'DESC' },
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

  async findOne(id: number): Promise<ContactMessage> {
    const entity = await this.contactMessageRepository.findOne({
      where: { id },
    });
    if (!entity) {
      throw new NotFoundException(`ContactMessage with ID ${id} not found`);
    }
    return entity;
  }

  async create(dto: CreateContactMessageDto): Promise<ContactMessage> {
    const entity = this.contactMessageRepository.create(dto);
    const saved = await this.contactMessageRepository.save(entity);

    // Send notification email to admin (non-blocking — fire and forget)
    this.mailService
      .sendNewContactMessageNotification({
        name: saved.name,
        email: saved.email,
        phone: saved.phone,
        service: saved.service,
        country: saved.country,
        message: saved.message,
      })
      .catch((err: unknown) => {
        this.logger.error(
          'Failed to send admin notification email for new contact message',
          (err as Error).message,
        );
      });

    return saved;
  }

  async updateStatus(
    id: number,
    dto: StatusUpdateDto,
  ): Promise<ContactMessage> {
    const entity = await this.findOne(id);
    entity.status = dto.status;
    return this.contactMessageRepository.save(entity);
  }

  async remove(id: number): Promise<void> {
    const result = await this.contactMessageRepository.delete(id);
    if (!result.affected) {
      throw new NotFoundException(`ContactMessage with ID ${id} not found`);
    }
  }
}
