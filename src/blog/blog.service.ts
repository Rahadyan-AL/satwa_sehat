import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateBlogDto } from './dto/create-blog.dto';
import { UpdateBlogDto } from './dto/update-blog.dto';

@Injectable()
export class BlogService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createBlogDto: CreateBlogDto) {
    try {
      const blog = await this.prisma.blog.create({
        data: {
          title: createBlogDto.title,
          content: createBlogDto.content,
        },
      });
      return { success: true, message: 'Blog created successfully',  blog };
    } catch (error) {
      return { success: false, message: `Something went wrong: ${error.message}` };
    }
  }

  async findAll() {
    try {
      const blogs = await this.prisma.blog.findMany();
      return { success: true, message: 'Blogs retrieved successfully',  blogs };
    } catch (error) {
      return { success: false, message: `Something went wrong: ${error.message}` };
    }
  }

  async findOne(id: number) {
    try {
      const blog = await this.prisma.blog.findUnique({ where: { id } });
      if (!blog) return { success: false, message: 'Blog not found' };
      return { success: true, message: 'Blog retrieved successfully',  blog };
    } catch (error) {
      return { success: false, message: `Something went wrong: ${error.message}` };
    }
  }

  async update(id: number, updateBlogDto: UpdateBlogDto) {
    try {
      const existing = await this.prisma.blog.findUnique({ where: { id } });
      if (!existing) return { success: false, message: 'Blog not found' };
      const updated = await this.prisma.blog.update({
        where: { id },
        data: {
          title: updateBlogDto.title,
          content: updateBlogDto.content,
        },
      });
      return { success: true, message: 'Blog updated successfully',  updated };
    } catch (error) {
      return { success: false, message: `Something went wrong: ${error.message}` };
    }
  }

  async remove(id: number) {
    try {
      const existing = await this.prisma.blog.findUnique({ where: { id } });
      if (!existing) return { success: false, message: 'Blog not found' };
      await this.prisma.blog.delete({ where: { id } });
      return { success: true, message: 'Blog deleted successfully' };
    } catch (error) {
      return { success: false, message: `Something went wrong: ${error.message}` };
    }
  }
}