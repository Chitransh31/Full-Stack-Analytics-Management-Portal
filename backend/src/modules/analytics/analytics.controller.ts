import {
  Controller,
  Get,
  Post,
  Body,
  Query,
  Req,
} from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { Request } from 'express';
import { AnalyticsService } from './analytics.service';
import { CreateEventDto } from './dto/create-event.dto';
import { AnalyticsQueryDto } from './dto/analytics-query.dto';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { Role } from '../../common/constants/roles.enum';

@ApiTags('Analytics')
@ApiBearerAuth()
@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Post('events')
  recordEvent(
    @Body() dto: CreateEventDto,
    @CurrentUser('id') userId: string,
    @Req() req: Request,
  ) {
    return this.analyticsService.recordEvent(
      dto,
      userId,
      req.ip,
      req.headers['user-agent'],
    );
  }

  @Get('events')
  @Roles(Role.MANAGER)
  getEvents(@Query() query: AnalyticsQueryDto) {
    return this.analyticsService.getEvents(query);
  }

  @Get('summary')
  @Roles(Role.VIEWER)
  getSummary(
    @Query('from') from?: string,
    @Query('to') to?: string,
  ) {
    return this.analyticsService.getSummary(
      from ? new Date(from) : undefined,
      to ? new Date(to) : undefined,
    );
  }

  @Get('trends')
  @Roles(Role.VIEWER)
  getTrends(
    @Query('from') from: string,
    @Query('to') to: string,
  ) {
    const defaultFrom = new Date();
    defaultFrom.setDate(defaultFrom.getDate() - 30);
    return this.analyticsService.getTrends(
      from ? new Date(from) : defaultFrom,
      to ? new Date(to) : new Date(),
    );
  }
}
