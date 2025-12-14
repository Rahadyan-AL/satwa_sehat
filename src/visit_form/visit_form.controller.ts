import { Controller, Get, Post, Body, Param, Delete } from '@nestjs/common';
import { VisitFormService } from './visit_form.service';
import { CreateVisitFormDto } from './dto/create-visit_form.dto';

@Controller('visit-form')
export class VisitFormController { // ← pastikan nama class ini benar
  constructor(private readonly visitFormService: VisitFormService) {}

  @Post()
  create(@Body() createVisitFormDto: CreateVisitFormDto) {
    return this.visitFormService.create(createVisitFormDto);
  }

  @Get()
  findAll() {
    return this.visitFormService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.visitFormService.findOne(+id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.visitFormService.remove(+id);
  }
}