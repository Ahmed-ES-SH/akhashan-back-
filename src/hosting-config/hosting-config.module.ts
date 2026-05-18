import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HostingConfig } from './schema/hosting-config.schema';
import { HostingConfigService } from './hosting-config.service';
import { HostingConfigController } from './hosting-config.controller';

@Module({
  imports: [TypeOrmModule.forFeature([HostingConfig])],
  controllers: [HostingConfigController],
  providers: [HostingConfigService],
  exports: [HostingConfigService],
})
export class HostingConfigModule {}
