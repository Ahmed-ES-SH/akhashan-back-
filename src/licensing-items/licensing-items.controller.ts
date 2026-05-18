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
import { LicensingItemsService } from './licensing-items.service';
import {
  CreateLicensingItemDto,
  UpdateLicensingItemDto,
} from './dto/licensing-item.dto';
import { ReorderDto, BulkReorderDto } from '../common/dto/reorder.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/Roles.decorator';
import { UserRoleEnum } from '../auth/types/UserRoleEnum';

@ApiTags('Admin — Licensing Items')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRoleEnum.ADMIN)
@Controller('api/admin/licensing-items')
export class LicensingItemsController {
  constructor(private readonly licensingItemsService: LicensingItemsService) {}

  @Get()
  @ApiOperation({ summary: 'List all licensing items ordered by sort_order' })
  @ApiResponse({ status: 200, description: 'Returns all licensing items' })
  async findAll() {
    return this.licensingItemsService.findAll();
  }

  @Post()
  @ApiOperation({ summary: 'Create a new licensing item' })
  @ApiResponse({ status: 201, description: 'Licensing item created' })
  async create(@Body() dto: CreateLicensingItemDto) {
    return this.licensingItemsService.create(dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a licensing item' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Licensing item updated' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateLicensingItemDto,
  ) {
    return this.licensingItemsService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a licensing item' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Licensing item deleted' })
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.licensingItemsService.remove(id);
  }

  @Patch(':id/reorder')
  @ApiOperation({ summary: 'Reorder a licensing item' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Licensing item reordered' })
  async reorder(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: ReorderDto,
  ) {
    return this.licensingItemsService.reorder(id, dto.sort_order ?? 0);
  }

  @Patch('reorder')
  @ApiOperation({ summary: 'Bulk reorder licensing items' })
  @ApiBody({ type: BulkReorderDto })
  @ApiResponse({ status: 200, description: 'Licensing items reordered' })
  async bulkReorder(@Body() dto: BulkReorderDto) {
    if (!dto.ids || !dto.ids.length) {
      return this.licensingItemsService.findAll();
    }
    return this.licensingItemsService.bulkReorder(dto.ids);
  }
}
