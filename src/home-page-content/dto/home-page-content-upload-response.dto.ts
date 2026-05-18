import { ApiPropertyOptional } from '@nestjs/swagger';

export class HeroImageUploadResponseDto {
  @ApiPropertyOptional()
  imageUrl_en?: string;

  @ApiPropertyOptional()
  imageUrl_ar?: string;
}
