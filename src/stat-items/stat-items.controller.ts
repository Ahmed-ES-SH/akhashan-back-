import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Patch,
  Param,
  Body,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';
import { StatItemsService } from './stat-items.service';
import { CreateStatItemDto, UpdateStatItemDto } from './dto/stat-item.dto';
import { ReorderDto, BulkReorderDto } from '../common/dto/reorder.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/Roles.decorator';
import { UserRoleEnum } from '../auth/types/UserRoleEnum';

@ApiTags('Admin — Stat Items')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRoleEnum.ADMIN)
@Controller('api/admin/stat-items')
export class StatItemsController {
  constructor(private readonly statItemsService: StatItemsService) {}

  @Get()
  @ApiOperation({ summary: 'List all stat items ordered by sort_order' })
  @ApiResponse({ status: 200, description: 'Returns all stat items' })
  async findAll() {
    return this.statItemsService.findAll();
  }

  @Post()
  @ApiOperation({ summary: 'Create a new stat item' })
  @ApiResponse({ status: 201, description: 'Stat item created' })
  async create(@Body() dto: CreateStatItemDto) {
    return this.statItemsService.create(dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a stat item' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Stat item updated' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateStatItemDto,
  ) {
    return this.statItemsService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a stat item' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Stat item deleted' })
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.statItemsService.remove(id);
  }

  @Patch(':id/reorder')
  @ApiOperation({ summary: 'Reorder a stat item' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Stat item reordered' })
  async reorder(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: ReorderDto,
  ) {
    return this.statItemsService.reorder(id, dto.sort_order ?? 0);
  }

  @Patch('reorder')
  @ApiOperation({ summary: 'Bulk reorder stat items' })
  @ApiBody({ type: BulkReorderDto })
  @ApiResponse({ status: 200, description: 'Stat items reordered' })
  async bulkReorder(@Body() dto: BulkReorderDto) {
    if (!dto.ids || !dto.ids.length) {
      return this.statItemsService.findAll();
    }
    return this.statItemsService.bulkReorder(dto.ids);
  }
}
