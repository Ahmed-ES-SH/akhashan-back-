import { IsEnum, IsOptional } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

/**
 * Supported locale codes for public API responses.
 */
export enum LocaleEnum {
  EN = 'en',
  AR = 'ar',
}

/**
 * Query DTO for locale filtering on public endpoints.
 * Defaults to 'en' if not provided.
 */
export class LocaleQueryDto {
  @ApiPropertyOptional({
    enum: LocaleEnum,
    default: LocaleEnum.EN,
    description: 'Response locale: en (English) or ar (Arabic)',
  })
  @IsOptional()
  @IsEnum(LocaleEnum)
  locale?: LocaleEnum = LocaleEnum.EN;
}
