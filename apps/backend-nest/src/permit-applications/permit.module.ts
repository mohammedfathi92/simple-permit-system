import { Module } from '@nestjs/common';
import { PermitApplicationController } from './permit.controller';
import { PermitApplicationService } from './permit.service';

@Module({
  controllers: [PermitApplicationController],
  providers: [PermitApplicationService],
  exports: [PermitApplicationService],
})
export class PermitApplicationModule {}

