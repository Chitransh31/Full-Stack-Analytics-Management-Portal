'use client';

import { useUserGrowthChart } from '@/hooks/use-analytics';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { AreaChart } from '@/components/charts/area-chart';

export function UserGrowthChart() {
  const { data: trends, isLoading } = useUserGrowthChart();

  return (
    <Card>
      <CardHeader>
        <CardTitle>User Growth</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex h-[300px] items-center justify-center text-sm text-gray-500">
            Loading...
          </div>
        ) : !trends?.length ? (
          <div className="flex h-[300px] items-center justify-center text-sm text-gray-500">
            No data available
          </div>
        ) : (
          <AreaChart data={trends} xKey="date" yKey="count" />
        )}
      </CardContent>
    </Card>
  );
}
