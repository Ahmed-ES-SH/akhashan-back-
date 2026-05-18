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
import { CountriesService } from './countries.service';
import { CreateCountryDto, UpdateCountryDto } from './dto/country.dto';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import { ReorderDto, BulkReorderDto } from '../common/dto/reorder.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/Roles.decorator';
import { UserRoleEnum } from '../auth/types/UserRoleEnum';

@ApiTags('Admin — Countries')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRoleEnum.ADMIN)
@Controller('api/admin/countries')
export class CountriesController {
  constructor(private readonly countriesService: CountriesService) {}

  @Get()
  @ApiOperation({ summary: 'List countries with pagination' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiResponse({ status: 200, description: 'Returns paginated countries' })
  async findAll(@Query() pagination: PaginationQueryDto) {
    return this.countriesService.findAll(pagination);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new country' })
  @ApiResponse({ status: 201, description: 'Country created' })
  async create(@Body() dto: CreateCountryDto) {
    return this.countriesService.create(dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a country' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Country updated' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateCountryDto,
  ) {
    return this.countriesService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a country' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Country deleted' })
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.countriesService.remove(id);
  }

  @Patch(':id/toggle')
  @ApiOperation({ summary: 'Toggle country is_active status' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Country toggled' })
  async toggle(@Param('id', ParseIntPipe) id: number) {
    return this.countriesService.toggleActive(id);
  }

  @Patch(':id/reorder')
  @ApiOperation({ summary: 'Reorder a country' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Country reordered' })
  async reorder(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: ReorderDto,
  ) {
    return this.countriesService.reorder(id, dto.sort_order ?? 0);
  }

  @Patch('reorder')
  @ApiOperation({ summary: 'Bulk reorder countries' })
  @ApiBody({ type: BulkReorderDto })
  @ApiResponse({ status: 200, description: 'Countries reordered' })
  async bulkReorder(@Body() dto: BulkReorderDto) {
    if (!dto.ids || !dto.ids.length) {
      return this.countriesService.findAll({ page: 1, limit: 1000 });
    }
    return this.countriesService.bulkReorder(dto.ids);
  }
}
