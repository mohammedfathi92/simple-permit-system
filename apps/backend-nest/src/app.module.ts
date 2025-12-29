import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { PermitApplicationModule } from './permit-applications/permit.module';

@Module({
  imports: [
    PrismaModule,
    PermitApplicationModule,
  ],
})
export class AppModule {}

