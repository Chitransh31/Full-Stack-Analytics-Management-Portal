import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { DashboardService } from './dashboard.service';
import { Roles } from '../../common/decorators/roles.decorator';
import { Role } from '../../common/constants/roles.enum';

@ApiTags('Dashboard')
@ApiBearerAuth()
@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('summary')
  @Roles(Role.VIEWER)
  getSummary() {
    return this.dashboardService.getSummary();
  }

  @Get('charts/user-growth')
  @Roles(Role.VIEWER)
  getUserGrowthChart() {
    return this.dashboardService.getUserGrowthChart();
  }

  @Get('charts/events')
  @Roles(Role.VIEWER)
  getEventsChart() {
    return this.dashboardService.getEventsChart();
  }

  @Get('recent-activity')
  @Roles(Role.VIEWER)
  getRecentActivity() {
    return this.dashboardService.getRecentActivity();
  }
}
