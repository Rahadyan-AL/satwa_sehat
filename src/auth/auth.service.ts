import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { BcryptService } from 'src/bcrypt/bcrypt.service';
import { AuthDto } from './dto/auth.dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly bcrypt: BcryptService,
    private readonly jwt: JwtService,
  ) {}

  async login(authDto: AuthDto) {
    try {
      const { email, password } = authDto;

      const user = await this.prisma.user.findUnique({ where: { email } });
      if (!user) {
        return { success: false, message: 'Email is not registered' };
      }

      const isMatch = await this.bcrypt.comparePassword(password, user.password);
      if (!isMatch) {
        return { success: false, message: 'Password incorrect' };
      }

      const token = this.jwt.sign({
        id: user.id,
        email: user.email,
        role: user.role,
      });

      return {
        success: true,
        message: 'Login successfully',
        data: { token, role: user.role },
      };
    } catch (error) {
      return { success: false, message: `Something went wrong: ${error.message}` };
    }
  }
}