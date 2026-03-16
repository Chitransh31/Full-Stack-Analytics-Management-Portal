import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { AnalyticsEvent } from './entities/analytics-event.entity';
import { PageView } from './entities/page-view.entity';
import { AnalyticsQueryDto } from './dto/analytics-query.dto';

@Injectable()
export class AnalyticsRepository {
  constructor(
    @InjectRepository(AnalyticsEvent)
    private readonly eventRepo: Repository<AnalyticsEvent>,
    @InjectRepository(PageView)
    private readonly pageViewRepo: Repository<PageView>,
  ) {}

  async createEvent(data: Partial<AnalyticsEvent>): Promise<AnalyticsEvent> {
    const event = this.eventRepo.create(data);
    return this.eventRepo.save(event);
  }

  async findEvents(
    query: AnalyticsQueryDto,
  ): Promise<[AnalyticsEvent[], number]> {
    const qb = this.eventRepo.createQueryBuilder('event');

    if (query.type) {
      qb.andWhere('event.event_type = :type', { type: query.type });
    }
    if (query.from) {
      qb.andWhere('event.created_at >= :from', { from: query.from });
    }
    if (query.to) {
      qb.andWhere('event.created_at <= :to', { to: query.to });
    }

    qb.orderBy('event.created_at', 'DESC')
      .skip((query.page - 1) * query.limit)
      .take(query.limit);

    return qb.getManyAndCount();
  }

  async getEventCountByType(
    from?: Date,
    to?: Date,
  ): Promise<{ eventType: string; count: number }[]> {
    const qb = this.eventRepo
      .createQueryBuilder('event')
      .select('event.event_type', 'eventType')
      .addSelect('COUNT(*)', 'count')
      .groupBy('event.event_type');

    if (from && to) {
      qb.where('event.created_at BETWEEN :from AND :to', { from, to });
    }

    return qb.getRawMany();
  }

  async getEventTrends(
    from: Date,
    to: Date,
  ): Promise<{ date: string; count: number }[]> {
    return this.eventRepo
      .createQueryBuilder('event')
      .select("DATE(event.created_at)", 'date')
      .addSelect('COUNT(*)', 'count')
      .where('event.created_at BETWEEN :from AND :to', { from, to })
      .groupBy('date')
      .orderBy('date', 'ASC')
      .getRawMany();
  }

  async countToday(): Promise<number> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    return this.eventRepo.count({
      where: { createdAt: Between(today, tomorrow) },
    });
  }

  async getRecentEvents(limit: number): Promise<AnalyticsEvent[]> {
    return this.eventRepo.find({
      relations: ['user'],
      order: { createdAt: 'DESC' },
      take: limit,
    });
  }
}
