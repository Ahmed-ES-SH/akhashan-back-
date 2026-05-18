import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsDateString, IsOptional } from 'class-validator';

export class UpdateHostingConfigDto {
  @ApiPropertyOptional({
    description: 'Hosting expiration date (ISO 8601)',
    example: '2026-06-15T00:00:00.000Z',
  })
  @IsOptional()
  @IsDateString()
  readonly expiration_date?: string;

  @ApiPropertyOptional({
    description: 'Whether hosting is currently active',
  })
  @IsOptional()
  @IsBoolean()
  readonly is_active?: boolean;
}
