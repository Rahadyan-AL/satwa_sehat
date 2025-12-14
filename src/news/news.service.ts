import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateNewsDto } from './dto/create-news.dto';
import { UpdateNewsDto } from './dto/update-news.dto';

@Injectable()
export class NewsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createNewsDto: CreateNewsDto) {
    try {
      const news = await this.prisma.news.create({
        data: {
          title: createNewsDto.title,
          content: createNewsDto.content,
        },
      });
      return { success: true, message: 'News created successfully',  news };
    } catch (error) {
      return { success: false, message: `Something went wrong: ${error.message}` };
    }
  }

  async findAll() {
    try {
      const news = await this.prisma.news.findMany();
      return { success: true, message: 'News retrieved successfully',  news };
    } catch (error) {
      return { success: false, message: `Something went wrong: ${error.message}` };
    }
  }

  async findOne(id: number) {
    try {
      const news = await this.prisma.news.findUnique({ where: { id } });
      if (!news) return { success: false, message: 'News not found' };
      return { success: true, message: 'News retrieved successfully',  news };
    } catch (error) {
      return { success: false, message: `Something went wrong: ${error.message}` };
    }
  }

  async update(id: number, updateNewsDto: UpdateNewsDto) {
    try {
      const existing = await this.prisma.news.findUnique({ where: { id } });
      if (!existing) return { success: false, message: 'News not found' };
      const updated = await this.prisma.news.update({
        where: { id },
        data: {
          title: updateNewsDto.title,
          content: updateNewsDto.content,
        },
      });
      return { success: true, message: 'News updated successfully',  updated };
    } catch (error) {
      return { success: false, message: `Something went wrong: ${error.message}` };
    }
  }

  async remove(id: number) {
    try {
      const existing = await this.prisma.news.findUnique({ where: { id } });
      if (!existing) return { success: false, message: 'News not found' };
      await this.prisma.news.delete({ where: { id } });
      return { success: true, message: 'News deleted successfully' };
    } catch (error) {
      return { success: false, message: `Something went wrong: ${error.message}` };
    }
  }
}