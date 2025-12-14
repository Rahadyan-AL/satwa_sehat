import { Module } from '@nestjs/common';
import { VisitFormService } from './visit_form.service';
import { VisitFormController } from './visit_form.controller';
import { PrismaModule } from 'src/prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [VisitFormController],
  providers: [VisitFormService],
})
export class VisitFormModule {}