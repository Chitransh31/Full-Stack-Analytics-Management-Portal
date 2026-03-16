import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, IsNull } from 'typeorm';
import { Session } from './entities/session.entity';

@Injectable()
export class SessionsRepository {
  constructor(
    @InjectRepository(Session)
    private readonly repo: Repository<Session>,
  ) {}

  async findActive(): Promise<Session[]> {
    return this.repo.find({
      where: { endedAt: IsNull() },
      relations: ['user'],
      order: { lastActive: 'DESC' },
    });
  }

  async findById(id: string): Promise<Session | null> {
    return this.repo.findOne({ where: { id }, relations: ['user'] });
  }

  async create(data: Partial<Session>): Promise<Session> {
    const session = this.repo.create(data);
    return this.repo.save(session);
  }

  async save(session: Session): Promise<Session> {
    return this.repo.save(session);
  }

  async countActive(): Promise<number> {
    return this.repo.count({ where: { endedAt: IsNull() } });
  }
}
