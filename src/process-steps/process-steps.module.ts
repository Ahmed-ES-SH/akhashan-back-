import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProcessStep } from './schema/process-step.schema';
import { ProcessStepsService } from './process-steps.service';
import { ProcessStepsController } from './process-steps.controller';

@Module({
  imports: [TypeOrmModule.forFeature([ProcessStep])],
  controllers: [ProcessStepsController],
  providers: [ProcessStepsService],
  exports: [ProcessStepsService],
})
export class ProcessStepsModule {}
