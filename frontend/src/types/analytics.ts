export interface AnalyticsEvent {
  id: string;
  eventType: string;
  eventData: Record<string, unknown>;
  userId?: string;
  pageUrl?: string;
  referrer?: string;
  createdAt: string;
}

export interface DashboardSummary {
  totalUsers: number;
  activeSessions: number;
  eventsToday: number;
  growthPercent: number;
}

export interface TrendPoint {
  date: string;
  count: number;
}

export interface EventTypeSummary {
  eventType: string;
  count: number;
}
