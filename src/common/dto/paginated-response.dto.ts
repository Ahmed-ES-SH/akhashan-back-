import { ApiProperty } from '@nestjs/swagger';

/**
 * Standard paginated response wrapper.
 * Used by list endpoints to return data + metadata.
 */
export class PaginatedResponseDto<T> {
  @ApiProperty({ isArray: true })
  data: T[];

  @ApiProperty()
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}
