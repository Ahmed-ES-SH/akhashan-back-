import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ContactMessageStatus } from '../schema/contact-message.schema';

/**
 * Response DTO for contact form submission.
 * Exposes only the fields the frontend needs after submission.
 */
export class ContactMessageResponseDto {
  @ApiProperty()
  id: number;

  @ApiProperty()
  name: string;

  @ApiProperty()
  email: string;

  @ApiPropertyOptional()
  phone?: string;

  @ApiPropertyOptional()
  service?: string;

  @ApiPropertyOptional()
  country?: string;

  @ApiPropertyOptional()
  message?: string;

  @ApiProperty({ enum: ContactMessageStatus })
  status: ContactMessageStatus;

  @ApiProperty()
  createdAt: Date;
}
