import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { UsersRepository } from './users.repository';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserResponseDto } from './dto/user-response.dto';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
import { PaginatedResult } from '../../common/interfaces/pagination.interface';

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  async findAll(
    query: PaginationQueryDto,
  ): Promise<PaginatedResult<UserResponseDto>> {
    const [users, total] = await this.usersRepository.findAllPaginated(query);
    return {
      data: users.map((u) => plainToInstance(UserResponseDto, u)),
      meta: {
        page: query.page,
        limit: query.limit,
        total,
        totalPages: Math.ceil(total / query.limit),
      },
    };
  }

  async findById(id: string): Promise<UserResponseDto> {
    const user = await this.usersRepository.findById(id);
    if (!user) {
      throw new NotFoundException(`User with ID "${id}" not found`);
    }
    return plainToInstance(UserResponseDto, user);
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.usersRepository.findByEmail(email);
  }

  async create(dto: CreateUserDto): Promise<UserResponseDto> {
    const existing = await this.usersRepository.findByEmail(dto.email);
    if (existing) {
      throw new ConflictException('Email already in use');
    }

    const user = await this.usersRepository.create({
      email: dto.email,
      firstName: dto.firstName,
      lastName: dto.lastName,
      roleId: dto.roleId,
      avatarUrl: dto.avatarUrl,
    });

    // Set password via the setter (triggers hashing in @BeforeInsert)
    user.password = dto.password;
    const saved = await this.usersRepository.save(user);

    return plainToInstance(UserResponseDto, saved);
  }

  async update(id: string, dto: UpdateUserDto): Promise<UserResponseDto> {
    const user = await this.usersRepository.findById(id);
    if (!user) {
      throw new NotFoundException(`User with ID "${id}" not found`);
    }

    Object.assign(user, dto);
    const saved = await this.usersRepository.save(user);
    return plainToInstance(UserResponseDto, saved);
  }

  async remove(id: string): Promise<void> {
    const user = await this.usersRepository.findById(id);
    if (!user) {
      throw new NotFoundException(`User with ID "${id}" not found`);
    }
    user.isActive = false;
    await this.usersRepository.save(user);
  }

  async updateLastLogin(id: string): Promise<void> {
    const user = await this.usersRepository.findById(id);
    if (user) {
      user.lastLoginAt = new Date();
      await this.usersRepository.save(user);
    }
  }

  async countAll(): Promise<number> {
    return this.usersRepository.countAll();
  }

  async countByDateRange(from: Date, to: Date): Promise<number> {
    return this.usersRepository.countByDateRange(from, to);
  }
}
