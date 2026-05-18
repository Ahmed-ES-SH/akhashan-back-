import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StatItem } from './schema/stat-item.schema';
import { StatItemsService } from './stat-items.service';
import { StatItemsController } from './stat-items.controller';

@Module({
  imports: [TypeOrmModule.forFeature([StatItem])],
  controllers: [StatItemsController],
  providers: [StatItemsService],
  exports: [StatItemsService],
})
export class StatItemsModule {}
