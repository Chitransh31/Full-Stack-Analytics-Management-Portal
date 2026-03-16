import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { User } from './entities/user.entity';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';

@Injectable()
export class UsersRepository {
  constructor(
    @InjectRepository(User)
    private readonly repo: Repository<User>,
  ) {}

  async findByEmail(email: string): Promise<User | null> {
    return this.repo.findOne({ where: { email }, relations: ['role'] });
  }

  async findById(id: string): Promise<User | null> {
    return this.repo.findOne({ where: { id }, relations: ['role'] });
  }

  async findAllPaginated(
    query: PaginationQueryDto,
  ): Promise<[User[], number]> {
    const where: Record<string, unknown>[] = [];

    if (query.search) {
      where.push(
        { firstName: ILike(`%${query.search}%`) },
        { lastName: ILike(`%${query.search}%`) },
        { email: ILike(`%${query.search}%`) },
      );
    }

    return this.repo.findAndCount({
      where: where.length > 0 ? where : undefined,
      relations: ['role'],
      skip: (query.page - 1) * query.limit,
      take: query.limit,
      order: { [query.sort]: query.order },
    });
  }

  async create(data: Partial<User>): Promise<User> {
    const user = this.repo.create(data);
    return this.repo.save(user);
  }

  async save(user: User): Promise<User> {
    return this.repo.save(user);
  }

  async countAll(): Promise<number> {
    return this.repo.count();
  }

  async countByDateRange(from: Date, to: Date): Promise<number> {
    return this.repo
      .createQueryBuilder('user')
      .where('user.created_at BETWEEN :from AND :to', { from, to })
      .getCount();
  }
}
