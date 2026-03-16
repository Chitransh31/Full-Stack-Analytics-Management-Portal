import { Injectable } from '@nestjs/common';
import { AnalyticsRepository } from './analytics.repository';
import { CreateEventDto } from './dto/create-event.dto';
import { AnalyticsQueryDto } from './dto/analytics-query.dto';
import { PaginatedResult } from '../../common/interfaces/pagination.interface';
import { AnalyticsEvent } from './entities/analytics-event.entity';

@Injectable()
export class AnalyticsService {
  constructor(private readonly analyticsRepository: AnalyticsRepository) {}

  async recordEvent(
    dto: CreateEventDto,
    userId?: string,
    ipAddress?: string,
    userAgent?: string,
  ): Promise<AnalyticsEvent> {
    return this.analyticsRepository.createEvent({
      eventType: dto.eventType,
      eventData: dto.eventData || {},
      pageUrl: dto.pageUrl,
      referrer: dto.referrer,
      userId,
      ipAddress,
      userAgent,
    });
  }

  async getEvents(
    query: AnalyticsQueryDto,
  ): Promise<PaginatedResult<AnalyticsEvent>> {
    const [events, total] = await this.analyticsRepository.findEvents(query);
    return {
      data: events,
      meta: {
        page: query.page,
        limit: query.limit,
        total,
        totalPages: Math.ceil(total / query.limit),
      },
    };
  }

  async getSummary(from?: Date, to?: Date) {
    const eventsByType = await this.analyticsRepository.getEventCountByType(
      from,
      to,
    );
    const todayCount = await this.analyticsRepository.countToday();

    return {
      todayCount,
      eventsByType,
    };
  }

  async getTrends(from: Date, to: Date) {
    return this.analyticsRepository.getEventTrends(from, to);
  }

  async getRecentEvents(limit = 20): Promise<AnalyticsEvent[]> {
    return this.analyticsRepository.getRecentEvents(limit);
  }

  async countToday(): Promise<number> {
    return this.analyticsRepository.countToday();
  }
}
