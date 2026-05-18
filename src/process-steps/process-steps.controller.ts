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
import { ProcessStepsService } from './process-steps.service';
import {
  CreateProcessStepDto,
  UpdateProcessStepDto,
} from './dto/process-step.dto';
import { ReorderDto, BulkReorderDto } from '../common/dto/reorder.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/Roles.decorator';
import { UserRoleEnum } from '../auth/types/UserRoleEnum';

@ApiTags('Admin — Process Steps')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRoleEnum.ADMIN)
@Controller('api/admin/process-steps')
export class ProcessStepsController {
  constructor(private readonly processStepsService: ProcessStepsService) {}

  @Get()
  @ApiOperation({ summary: 'List all process steps ordered by sort_order' })
  @ApiResponse({ status: 200, description: 'Returns all process steps' })
  async findAll() {
    return this.processStepsService.findAll();
  }

  @Post()
  @ApiOperation({ summary: 'Create a new process step' })
  @ApiResponse({ status: 201, description: 'Process step created' })
  async create(@Body() dto: CreateProcessStepDto) {
    return this.processStepsService.create(dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a process step' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Process step updated' })
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateProcessStepDto,
  ) {
    return this.processStepsService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a process step' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Process step deleted' })
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.processStepsService.remove(id);
  }

  @Patch(':id/reorder')
  @ApiOperation({ summary: 'Reorder a process step' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Process step reordered' })
  async reorder(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: ReorderDto,
  ) {
    return this.processStepsService.reorder(id, dto.sort_order ?? 0);
  }

  @Patch('reorder')
  @ApiOperation({ summary: 'Bulk reorder process steps' })
  @ApiBody({ type: BulkReorderDto })
  @ApiResponse({ status: 200, description: 'Process steps reordered' })
  async bulkReorder(@Body() dto: BulkReorderDto) {
    if (!dto.ids || !dto.ids.length) {
      return this.processStepsService.findAll();
    }
    return this.processStepsService.bulkReorder(dto.ids);
  }
}
