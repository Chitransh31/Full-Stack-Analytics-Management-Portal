import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { AnalyticsService } from '../analytics/analytics.service';
import { SessionsService } from '../sessions/sessions.service';

@Injectable()
export class DashboardService {
  constructor(
    private readonly usersService: UsersService,
    private readonly analyticsService: AnalyticsService,
    private readonly sessionsService: SessionsService,
  ) {}

  async getSummary() {
    const now = new Date();
    const thirtyDaysAgo = new Date(now);
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const sixtyDaysAgo = new Date(now);
    sixtyDaysAgo.setDate(sixtyDaysAgo.getDate() - 60);

    const [
      totalUsers,
      activeSessions,
      eventsToday,
      usersThisMonth,
      usersLastMonth,
    ] = await Promise.all([
      this.usersService.countAll(),
      this.sessionsService.countActive(),
      this.analyticsService.countToday(),
      this.usersService.countByDateRange(thirtyDaysAgo, now),
      this.usersService.countByDateRange(sixtyDaysAgo, thirtyDaysAgo),
    ]);

    const growthPercent =
      usersLastMonth > 0
        ? Math.round(
            ((usersThisMonth - usersLastMonth) / usersLastMonth) * 100,
          )
        : 0;

    return {
      totalUsers,
      activeSessions,
      eventsToday,
      growthPercent,
    };
  }

  async getUserGrowthChart() {
    const now = new Date();
    const thirtyDaysAgo = new Date(now);
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    return this.analyticsService.getTrends(thirtyDaysAgo, now);
  }

  async getEventsChart() {
    const now = new Date();
    const thirtyDaysAgo = new Date(now);
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    return this.analyticsService.getSummary(thirtyDaysAgo, now);
  }

  async getRecentActivity() {
    return this.analyticsService.getRecentEvents(20);
  }
}
