import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { BcryptService } from 'src/bcrypt/bcrypt.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UserService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly bcrypt: BcryptService,
  ) {}

  async create(createUserDto: CreateUserDto) {
    try {
      const { email, username, password, role = 'user' } = createUserDto;
      const existing = await this.prisma.user.findUnique({ where: { email } });
      if (existing) {
        return { success: false, message: 'Email is already registered' };
      }
      const hashedPassword = await this.bcrypt.hashPassword(password);
      const user = await this.prisma.user.create({
        data: {
          email,
          username,
          password: hashedPassword,
          role,
        },
      });
      return { success: true, message: 'User created successfully', data: user };
    } catch (error) {
      return { success: false, message: `Something went wrong: ${error.message}` };
    }
  }

  async findAll() {
    try {
      const users = await this.prisma.user.findMany();
      return { success: true, message: 'Users retrieved successfully',  users };
    } catch (error) {
      return { success: false, message: `Something went wrong: ${error.message}` };
    }
  }

  async findOne(id: number) {
    try {
      const user = await this.prisma.user.findUnique({ where: { id } });
      if (!user) return { success: false, message: 'User not found' };
      return { success: true, message: 'User retrieved successfully',  user };
    } catch (error) {
      return { success: false, message: `Something went wrong: ${error.message}` };
    }
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    try {
      const existing = await this.prisma.user.findUnique({ where: { id } });
      if (!existing) return { success: false, message: 'User not found' };
      const data: any = {};
      if (updateUserDto.email !== undefined) data.email = updateUserDto.email;
      if (updateUserDto.username !== undefined) data.username = updateUserDto.username;
      if (updateUserDto.role !== undefined) data.role = updateUserDto.role;
      if (updateUserDto.password !== undefined) {
        data.password = await this.bcrypt.hashPassword(updateUserDto.password);
      }
      const updatedUser = await this.prisma.user.update({
        where: { id },
         data,
      });
      return { success: true, message: 'User updated successfully',  updatedUser };
    } catch (error) {
      return { success: false, message: `Something went wrong: ${error.message}` };
    }
  }

  async remove(id: number) {
    try {
      const existing = await this.prisma.user.findUnique({ where: { id } });
      if (!existing) return { success: false, message: 'User not found' };
      await this.prisma.user.delete({ where: { id } });
      return { success: true, message: 'User deleted successfully' };
    } catch (error) {
      return { success: false, message: `Something went wrong: ${error.message}` };
    }
  }
}