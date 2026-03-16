'use client';

import { useRecentActivity } from '@/hooks/use-analytics';
import { formatDateTime } from '@/lib/utils';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Activity } from 'lucide-react';

export function RecentActivity() {
  const { data: events, isLoading } = useRecentActivity();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <p className="text-sm text-gray-500">Loading...</p>
        ) : !events?.length ? (
          <p className="text-sm text-gray-500">No recent activity</p>
        ) : (
          <ul className="space-y-3">
            {events.slice(0, 10).map((event) => (
              <li key={event.id} className="flex items-start gap-3">
                <div className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-gray-100">
                  <Activity className="h-3 w-3 text-gray-500" />
                </div>
                <div className="flex-1 text-sm">
                  <p className="font-medium text-gray-900">
                    {event.eventType}
                  </p>
                  <p className="text-gray-500">
                    {event.pageUrl || 'N/A'} &middot;{' '}
                    {formatDateTime(event.createdAt)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
