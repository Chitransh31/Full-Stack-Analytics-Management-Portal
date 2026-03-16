import {
  Injectable,
  UnauthorizedException,
  ConflictException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { v4 as uuidv4 } from 'uuid';
import { UsersService } from '../users/users.service';
import { UsersRepository } from '../users/users.repository';
import { RolesService } from '../roles/roles.service';
import { RefreshToken } from '../users/entities/refresh-token.entity';
import { User } from '../users/entities/user.entity';
import { RegisterDto } from './dto/register.dto';
import { JwtPayload } from './interfaces/jwt-payload.interface';
import { Role } from '../../common/constants/roles.enum';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private usersRepository: UsersRepository,
    private rolesService: RolesService,
    private jwtService: JwtService,
    private configService: ConfigService,
    @InjectRepository(RefreshToken)
    private refreshTokenRepo: Repository<RefreshToken>,
  ) {}

  async validateUser(email: string, password: string): Promise<User | null> {
    const user = await this.usersService.findByEmail(email);
    if (user && user.isActive && (await user.validatePassword(password))) {
      return user;
    }
    return null;
  }

  async login(user: User) {
    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      role: user.role.name,
    };

    const accessToken = this.jwtService.sign(payload);
    const refreshToken = await this.createRefreshToken(user.id);

    await this.usersService.updateLastLogin(user.id);

    return {
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
      },
    };
  }

  async register(dto: RegisterDto) {
    const existing = await this.usersService.findByEmail(dto.email);
    if (existing) {
      throw new ConflictException('Email already in use');
    }

    const viewerRole = await this.rolesService.findByName(Role.VIEWER);

    const user = await this.usersRepository.create({
      email: dto.email,
      firstName: dto.firstName,
      lastName: dto.lastName,
      roleId: viewerRole.id,
    });
    user.password = dto.password;
    const saved = await this.usersRepository.save(user);

    return this.login(saved);
  }

  async refreshTokens(userId: string, refreshToken: string) {
    const tokenRecords = await this.refreshTokenRepo.find({
      where: { userId, revoked: false },
      order: { createdAt: 'DESC' },
    });

    let isValid = false;
    for (const record of tokenRecords) {
      if (await bcrypt.compare(refreshToken, record.tokenHash)) {
        if (record.expiresAt > new Date()) {
          isValid = true;
          record.revoked = true;
          await this.refreshTokenRepo.save(record);
        }
        break;
      }
    }

    if (!isValid) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    const existingUser = await this.usersRepository.findById(userId);
    if (!existingUser) {
      throw new UnauthorizedException('User not found or inactive');
    }
    const user = await this.usersService.findByEmail(existingUser.email);
    if (!user || !user.isActive) {
      throw new UnauthorizedException('User not found or inactive');
    }

    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      role: user.role.name,
    };

    const newAccessToken = this.jwtService.sign(payload);
    const newRefreshToken = await this.createRefreshToken(userId);

    return {
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
    };
  }

  async logout(userId: string) {
    await this.refreshTokenRepo.update(
      { userId, revoked: false },
      { revoked: true },
    );
  }

  private async createRefreshToken(userId: string): Promise<string> {
    const token = uuidv4();
    const hash = await bcrypt.hash(token, 10);

    const expiresIn = this.configService.get<string>('jwt.refreshExpiresIn') || '7d';
    const days = parseInt(expiresIn.replace('d', ''), 10) || 7;
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + days);

    const refreshToken = this.refreshTokenRepo.create({
      userId,
      tokenHash: hash,
      expiresAt,
    });
    await this.refreshTokenRepo.save(refreshToken);

    return this.jwtService.sign(
      { sub: userId, tokenId: token },
      {
        secret: this.configService.get<string>('jwt.refreshSecret'),
        expiresIn: this.configService.get<string>('jwt.refreshExpiresIn'),
      },
    );
  }

  async getProfile(userId: string) {
    return this.usersService.findById(userId);
  }
}
