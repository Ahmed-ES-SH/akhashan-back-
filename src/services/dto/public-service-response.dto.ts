import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/**
 * Locale-filtered service response for public API.
 * Only returns active services with locale-specific fields.
 */
export class PublicServiceResponseDto {
  @ApiProperty()
  id: number;

  @ApiPropertyOptional()
  icon?: string;

  @ApiPropertyOptional()
  title?: string;

  @ApiPropertyOptional()
  desc?: string;

  @ApiPropertyOptional()
  button_label?: string;

  @ApiPropertyOptional()
  metric_value?: string;

  @ApiPropertyOptional()
  metric_suffix?: string;

  @ApiPropertyOptional()
  metric_label?: string;
}
