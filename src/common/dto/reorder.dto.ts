import { IsOptional, IsInt, Min } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';

/**
 * Reorder request body — accepts a new sort_order value.
 */
export class ReorderDto {
  @ApiPropertyOptional({ description: 'New sort_order position' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  sort_order?: number;
}

/**
 * Bulk reorder request body — accepts an ordered array of IDs.
 * Server assigns sort_order based on array position (1-indexed).
 */
export class BulkReorderDto {
  @ApiPropertyOptional({
    description: 'Ordered array of IDs. Position determines sort_order.',
    type: [Number],
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt({ each: true })
  ids?: number[];
}
