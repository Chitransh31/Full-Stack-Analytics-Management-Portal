'use client';

import { useState } from 'react';
import { useAnalyticsTrends, useAnalyticsSummary } from '@/hooks/use-analytics';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { BarChart } from '@/components/charts/bar-chart';
import { LineChart } from '@/components/charts/line-chart';
import { PieChart } from '@/components/charts/pie-chart';
import { Input } from '@/components/ui/input';

export default function AnalyticsPage() {
  const defaultFrom = new Date();
  defaultFrom.setDate(defaultFrom.getDate() - 30);

  const [from, setFrom] = useState(defaultFrom.toISOString().split('T')[0]);
  const [to, setTo] = useState(new Date().toISOString().split('T')[0]);

  const { data: trends } = useAnalyticsTrends(from, to);
  const { data: summary } = useAnalyticsSummary(from, to);

  const pieData =
    summary?.eventsByType?.map((e) => ({
      name: e.eventType,
      value: Number(e.count),
    })) || [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
        <div className="flex items-center gap-4">
          <Input
            type="date"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            className="w-auto"
          />
          <span className="text-gray-500">to</span>
          <Input
            type="date"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className="w-auto"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Event Trends</CardTitle>
          </CardHeader>
          <CardContent>
            {trends?.length ? (
              <LineChart data={trends} xKey="date" yKey="count" />
            ) : (
              <div className="flex h-[300px] items-center justify-center text-sm text-gray-500">
                No data for this period
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Events by Type</CardTitle>
          </CardHeader>
          <CardContent>
            {pieData.length > 0 ? (
              <PieChart data={pieData} />
            ) : (
              <div className="flex h-[300px] items-center justify-center text-sm text-gray-500">
                No data for this period
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Daily Events</CardTitle>
        </CardHeader>
        <CardContent>
          {trends?.length ? (
            <BarChart data={trends} xKey="date" yKey="count" height={400} />
          ) : (
            <div className="flex h-[400px] items-center justify-center text-sm text-gray-500">
              No data for this period
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
