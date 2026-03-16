import { Module } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { DashboardController } from './dashboard.controller';
import { UsersModule } from '../users/users.module';
import { AnalyticsModule } from '../analytics/analytics.module';
import { SessionsModule } from '../sessions/sessions.module';

@Module({
  imports: [UsersModule, AnalyticsModule, SessionsModule],
  providers: [DashboardService],
  controllers: [DashboardController],
})
export class DashboardModule {}
