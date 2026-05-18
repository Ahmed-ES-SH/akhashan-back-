import {
  IsEmail,
  IsEnum,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';
import { Transform } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ContactMessageStatus } from '../schema/contact-message.schema';
import { stripHtml } from '../../common/utils/sanitize-html.util';

export class CreateContactMessageDto {
  @ApiProperty()
  @IsString()
  @MaxLength(200)
  @Transform(({ value }) => stripHtml(value))
  name: string;

  @ApiProperty()
  @IsEmail()
  @MaxLength(255)
  @Transform(({ value }) => stripHtml(value))
  email: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(50)
  @Transform(({ value }) => (value ? stripHtml(value) : value))
  phone?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(200)
  @Transform(({ value }) => (value ? stripHtml(value) : value))
  service?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(200)
  @Transform(({ value }) => (value ? stripHtml(value) : value))
  country?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @MaxLength(5000)
  @Transform(({ value }) => (value ? stripHtml(value) : value))
  message?: string;
}

export class StatusUpdateDto {
  @ApiProperty({ enum: ContactMessageStatus })
  @IsEnum(ContactMessageStatus)
  status: ContactMessageStatus;
}
