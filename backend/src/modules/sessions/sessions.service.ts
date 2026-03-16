import { Injectable, NotFoundException } from '@nestjs/common';
import { SessionsRepository } from './sessions.repository';
import { Session } from './entities/session.entity';

@Injectable()
export class SessionsService {
  constructor(private readonly sessionsRepository: SessionsRepository) {}

  async getActiveSessions(): Promise<Session[]> {
    return this.sessionsRepository.findActive();
  }

  async createSession(
    userId: string,
    ipAddress?: string,
    userAgent?: string,
  ): Promise<Session> {
    return this.sessionsRepository.create({ userId, ipAddress, userAgent });
  }

  async endSession(id: string): Promise<void> {
    const session = await this.sessionsRepository.findById(id);
    if (!session) {
      throw new NotFoundException(`Session with ID "${id}" not found`);
    }
    session.endedAt = new Date();
    await this.sessionsRepository.save(session);
  }

  async countActive(): Promise<number> {
    return this.sessionsRepository.countActive();
  }
}
