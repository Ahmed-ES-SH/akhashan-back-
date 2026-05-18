import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

/**
 * Locale-filtered hero section response.
 */
export class HeroResponseDto {
  @ApiPropertyOptional()
  background_image?: string;

  @ApiPropertyOptional()
  badge?: string;

  @ApiPropertyOptional()
  heading?: string;

  @ApiPropertyOptional()
  highlight_text?: string;

  @ApiPropertyOptional()
  description?: string;

  @ApiPropertyOptional()
  license?: string;

  @ApiPropertyOptional()
  cta_primary?: string;

  @ApiPropertyOptional()
  whatsapp_number?: string;

  @ApiPropertyOptional()
  cta_whatsapp?: string;
}

/**
 * Locale-filtered stat item response (no DB metadata).
 */
export class StatItemResponseDto {
  @ApiPropertyOptional()
  icon?: string;

  @ApiPropertyOptional()
  target?: number;

  @ApiPropertyOptional()
  suffix?: string;

  @ApiPropertyOptional()
  label?: string;
}

/**
 * Locale-filtered stats section response.
 */
export class StatsSectionResponseDto {
  @ApiPropertyOptional()
  label?: string;

  @ApiPropertyOptional()
  heading?: string;

  @ApiPropertyOptional()
  description?: string;

  @ApiProperty({ type: [StatItemResponseDto] })
  items: StatItemResponseDto[] = [];
}

/**
 * Locale-filtered licensing item response.
 */
export class LicensingItemResponseDto {
  @ApiPropertyOptional()
  icon?: string;

  @ApiPropertyOptional()
  title?: string;

  @ApiPropertyOptional()
  desc?: string;

  @ApiPropertyOptional()
  tag?: string;
}

/**
 * Locale-filtered licensing section response.
 */
export class LicensingSectionResponseDto {
  @ApiPropertyOptional()
  label?: string;

  @ApiPropertyOptional()
  heading?: string;

  @ApiPropertyOptional()
  description?: string;

  @ApiProperty({ type: [LicensingItemResponseDto] })
  items: LicensingItemResponseDto[] = [];
}

/**
 * Locale-filtered process step response.
 */
export class ProcessStepResponseDto {
  @ApiPropertyOptional()
  step_number?: number;

  @ApiPropertyOptional()
  title?: string;

  @ApiPropertyOptional()
  desc?: string;
}

/**
 * Locale-filtered process section response.
 */
export class ProcessSectionResponseDto {
  @ApiPropertyOptional()
  label?: string;

  @ApiPropertyOptional()
  heading?: string;

  @ApiPropertyOptional()
  description?: string;

  @ApiProperty({ type: [ProcessStepResponseDto] })
  items: ProcessStepResponseDto[] = [];
}

/**
 * Locale-filtered section header response (used for services & countries headers).
 */
export class SectionHeaderResponseDto {
  @ApiPropertyOptional()
  label?: string;

  @ApiPropertyOptional()
  heading?: string;

  @ApiPropertyOptional()
  description?: string;
}

/**
 * Full locale-filtered home page content response.
 * Maps DB entity fields to clean, locale-specific nested structure.
 */
export class HomePageContentResponseDto {
  @ApiProperty({ type: HeroResponseDto })
  hero: HeroResponseDto;

  @ApiProperty({ type: StatsSectionResponseDto })
  stats: StatsSectionResponseDto;

  @ApiProperty({ type: LicensingSectionResponseDto })
  licensing: LicensingSectionResponseDto;

  @ApiProperty({ type: ProcessSectionResponseDto })
  process: ProcessSectionResponseDto;

  @ApiProperty({ type: SectionHeaderResponseDto })
  services_header: SectionHeaderResponseDto;

  @ApiProperty({ type: SectionHeaderResponseDto })
  countries_header: SectionHeaderResponseDto;
}
