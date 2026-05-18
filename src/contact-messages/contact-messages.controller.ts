import {
  Controller,
  Get,
  Delete,
  Patch,
  Param,
  Body,
  Query,
  ParseIntPipe,
  ParseEnumPipe,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { ContactMessagesService } from './contact-messages.service';
import { StatusUpdateDto } from './dto/contact-message.dto';
import { ContactMessageStatus } from './schema/contact-message.schema';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/Roles.decorator';
import { UserRoleEnum } from '../auth/types/UserRoleEnum';

@ApiTags('Admin — Contact Messages')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRoleEnum.ADMIN)
@Controller('api/admin/contact-messages')
export class ContactMessagesController {
  constructor(
    private readonly contactMessagesService: ContactMessagesService,
  ) {}

  @Get()
  @ApiOperation({
    summary: 'List contact messages with pagination and optional status filter',
  })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'status', required: false, enum: ContactMessageStatus })
  @ApiResponse({
    status: 200,
    description: 'Returns paginated contact messages',
  })
  async findAll(
    @Query('page', ParseIntPipe) page = 1,
    @Query('limit', ParseIntPipe) limit = 20,
    @Query(
      'status',
      new ParseEnumPipe(ContactMessageStatus, { optional: true }),
    )
    status?: ContactMessageStatus,
  ) {
    return this.contactMessagesService.findAll({ page, limit }, status);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a single contact message' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Returns the contact message' })
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.contactMessagesService.findOne(id);
  }

  @Patch(':id/status')
  @ApiOperation({ summary: 'Update contact message status' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Status updated' })
  async updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: StatusUpdateDto,
  ) {
    return this.contactMessagesService.updateStatus(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a contact message' })
  @ApiParam({ name: 'id', type: Number })
  @ApiResponse({ status: 200, description: 'Contact message deleted' })
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.contactMessagesService.remove(id);
  }
}
