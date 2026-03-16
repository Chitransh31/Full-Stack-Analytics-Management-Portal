'use client';

import { Users, Activity, BarChart3, TrendingUp } from 'lucide-react';
import { useDashboardSummary, useEventsChart } from '@/hooks/use-analytics';
import { StatsCard } from '@/components/dashboard/stats-card';
import { UserGrowthChart } from '@/components/dashboard/user-growth-chart';
import { RecentActivity } from '@/components/dashboard/recent-activity';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { PieChart } from '@/components/charts/pie-chart';

export default function DashboardPage() {
  const { data: summary, isLoading } = useDashboardSummary();
  const { data: eventsData } = useEventsChart();

  const pieData =
    eventsData?.eventsByType?.map((e) => ({
      name: e.eventType,
      value: Number(e.count),
    })) || [];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          label="Total Users"
          value={summary?.totalUsers || 0}
          icon={<Users className="h-6 w-6" />}
          change={summary?.growthPercent}
        />
        <StatsCard
          label="Active Sessions"
          value={summary?.activeSessions || 0}
          icon={<Activity className="h-6 w-6" />}
        />
        <StatsCard
          label="Events Today"
          value={summary?.eventsToday || 0}
          icon={<BarChart3 className="h-6 w-6" />}
        />
        <StatsCard
          label="Growth"
          value={summary?.growthPercent || 0}
          icon={<TrendingUp className="h-6 w-6" />}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <UserGrowthChart />
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Events by Type</CardTitle>
          </CardHeader>
          <CardContent>
            {pieData.length > 0 ? (
              <PieChart data={pieData} />
            ) : (
              <div className="flex h-[300px] items-center justify-center text-sm text-gray-500">
                No data available
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <RecentActivity />
      </div>
    </div>
  );
}
