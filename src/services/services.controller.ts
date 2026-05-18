import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Patch,
  Param,
  Body,
  Query,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
  ApiQuery,
  ApiBody,
} from '@nestjs/swagger';
import { ServicesService } from './services.service';
import { CreateServiceDto, UpdateServiceDto } from './dto/service.dto';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import { ReorderDto, BulkReorderDto } from '../common/dto/reorder.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/Roles.decorator';
import { UserRoleEnum } from '../auth/types/UserRoleEnum';

@ApiTags('Admin — Services')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRoleEnum.ADMIN)
@Controller('api/admin/services')
export class ServicesController {
  constructor(private readonly servicesService: ServicesService) {}

  @Get()
  @ApiOperation({ summary: 'List services with pagination' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiResponse({ status: 200, description: 'Returns paginated services' })
  async findAll(@Query() pagination: PaginationQueryDto) {
    return this.servicesService.findAll(pagination);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new service' })
  @ApiResponse({ status: 201, description: 'Service created' })
  async create(@Body() dto: CreateServiceDto) {
    return this.servicesService.create(dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a service' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Service updated' })
  @ApiResponse({ status: 404, description: 'Service not found' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateServiceDto,
  ) {
    return this.servicesService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a service' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Service deleted' })
  @ApiResponse({ status: 404, description: 'Service not found' })
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.servicesService.remove(id);
  }

  @Patch(':id/toggle')
  @ApiOperation({ summary: 'Toggle service is_active status' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Service toggled' })
  @ApiResponse({ status: 404, description: 'Service not found' })
  async toggle(@Param('id', ParseIntPipe) id: number) {
    return this.servicesService.toggleActive(id);
  }

  @Patch(':id/reorder')
  @ApiOperation({ summary: 'Reorder a service' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Service reordered' })
  @ApiResponse({ status: 404, description: 'Service not found' })
  async reorder(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: ReorderDto,
  ) {
    return this.servicesService.reorder(id, dto.sort_order ?? 0);
  }

  @Patch('reorder')
  @ApiOperation({ summary: 'Bulk reorder services' })
  @ApiBody({ type: BulkReorderDto })
  @ApiResponse({ status: 200, description: 'Services reordered' })
  async bulkReorder(@Body() dto: BulkReorderDto) {
    return this.servicesService.bulkReorder(dto.ids ?? []);
  }
}
