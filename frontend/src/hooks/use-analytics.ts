'use client';

import { useQuery } from '@tanstack/react-query';
import apiClient from '@/lib/api-client';
import { DashboardSummary, TrendPoint, EventTypeSummary, AnalyticsEvent } from '@/types/analytics';

export function useDashboardSummary() {
  return useQuery({
    queryKey: ['dashboard', 'summary'],
    queryFn: async () => {
      const { data } = await apiClient.get('/dashboard/summary');
      return (data.data || data) as DashboardSummary;
    },
  });
}

export function useUserGrowthChart() {
  return useQuery({
    queryKey: ['dashboard', 'user-growth'],
    queryFn: async () => {
      const { data } = await apiClient.get('/dashboard/charts/user-growth');
      return (data.data || data) as TrendPoint[];
    },
  });
}

export function useEventsChart() {
  return useQuery({
    queryKey: ['dashboard', 'events-chart'],
    queryFn: async () => {
      const { data } = await apiClient.get('/dashboard/charts/events');
      return (data.data || data) as { todayCount: number; eventsByType: EventTypeSummary[] };
    },
  });
}

export function useRecentActivity() {
  return useQuery({
    queryKey: ['dashboard', 'recent-activity'],
    queryFn: async () => {
      const { data } = await apiClient.get('/dashboard/recent-activity');
      return (data.data || data) as AnalyticsEvent[];
    },
  });
}

export function useAnalyticsTrends(from?: string, to?: string) {
  return useQuery({
    queryKey: ['analytics', 'trends', from, to],
    queryFn: async () => {
      const { data } = await apiClient.get('/analytics/trends', {
        params: { from, to },
      });
      return (data.data || data) as TrendPoint[];
    },
  });
}

export function useAnalyticsSummary(from?: string, to?: string) {
  return useQuery({
    queryKey: ['analytics', 'summary', from, to],
    queryFn: async () => {
      const { data } = await apiClient.get('/analytics/summary', {
        params: { from, to },
      });
      return (data.data || data) as { todayCount: number; eventsByType: EventTypeSummary[] };
    },
  });
}
