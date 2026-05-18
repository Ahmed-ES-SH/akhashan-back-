import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LicensingItem } from './schema/licensing-item.schema';
import { LicensingItemsService } from './licensing-items.service';
import { LicensingItemsController } from './licensing-items.controller';

@Module({
  imports: [TypeOrmModule.forFeature([LicensingItem])],
  controllers: [LicensingItemsController],
  providers: [LicensingItemsService],
  exports: [LicensingItemsService],
})
export class LicensingItemsModule {}
