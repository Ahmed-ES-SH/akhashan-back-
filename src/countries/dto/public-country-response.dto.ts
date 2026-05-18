import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { CountryRegion } from '../schema/country.schema';

/**
 * Locale-filtered country response for public API.
 * Only returns active countries with locale-specific fields.
 */
export class PublicCountryResponseDto {
  @ApiProperty()
  id: number;

  @ApiPropertyOptional()
  flag_emoji?: string;

  @ApiPropertyOptional()
  name?: string;

  @ApiPropertyOptional()
  specialty?: string;

  @ApiPropertyOptional({ enum: CountryRegion })
  region?: CountryRegion;

  @ApiPropertyOptional()
  workers_label?: string;
}
