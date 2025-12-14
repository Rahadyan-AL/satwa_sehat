import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateVisitFormDto } from './dto/create-visit_form.dto';

@Injectable()
export class VisitFormService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createVisitFormDto: CreateVisitFormDto) {
    try {
      const form = await this.prisma.visit_form.create({
        data: {
          name: createVisitFormDto.name,
          email: createVisitFormDto.email,
          message: createVisitFormDto.message,
        },
      });
      return { success: true, message: 'Visit form submitted successfully',  form };
    } catch (error) {
      return { success: false, message: `Something went wrong: ${error.message}` };
    }
  }

  async findAll() {
    try {
      const forms = await this.prisma.visit_form.findMany();
      return { success: true, message: 'Visit forms retrieved successfully',  forms };
    } catch (error) {
      return { success: false, message: `Something went wrong: ${error.message}` };
    }
  }

  async findOne(id: number) {
    try {
      const form = await this.prisma.visit_form.findUnique({ where: { id } });
      if (!form) return { success: false, message: 'Visit form not found' };
      return { success: true, message: 'Visit form retrieved successfully',  form };
    } catch (error) {
      return { success: false, message: `Something went wrong: ${error.message}` };
    }
  }

  async remove(id: number) {
    try {
      const existing = await this.prisma.visit_form.findUnique({ where: { id } });
      if (!existing) return { success: false, message: 'Visit form not found' };
      await this.prisma.visit_form.delete({ where: { id } });
      return { success: true, message: 'Visit form deleted successfully' };
    } catch (error) {
      return { success: false, message: `Something went wrong: ${error.message}` };
    }
  }
}