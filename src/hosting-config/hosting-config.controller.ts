import {
  Controller,
  Get,
  Put,
  Post,
  Body,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
import { HostingConfigService } from './hosting-config.service';
import { UpdateHostingConfigDto } from './dto/update-hosting-config.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/Roles.decorator';
import { UserRoleEnum } from '../auth/types/UserRoleEnum';

@ApiTags('Hosting Config (Admin)')
@ApiBearerAuth('access-token')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRoleEnum.ADMIN)
@Controller('api/admin/hosting-config')
export class HostingConfigController {
  constructor(private readonly hostingConfigService: HostingConfigService) {}

  @Get()
  @ApiOperation({ summary: 'Get current hosting configuration' })
  async findOne() {
    return this.hostingConfigService.findOne();
  }

  @Put()
  @ApiOperation({ summary: 'Update hosting expiration date or status' })
  async update(@Body() dto: UpdateHostingConfigDto) {
    return this.hostingConfigService.update(dto);
  }

  @Post('seed')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Seed default hosting configuration (idempotent)' })
  async seed() {
    return this.hostingConfigService.seed();
  }
}
