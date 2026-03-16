import { cn, formatNumber } from '@/lib/utils';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface StatsCardProps {
  label: string;
  value: number;
  icon: React.ReactNode;
  change?: number;
  className?: string;
}

export function StatsCard({ label, value, icon, change, className }: StatsCardProps) {
  return (
    <div className={cn('card flex items-center gap-4 p-6', className)}>
      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
        {icon}
      </div>
      <div className="flex-1">
        <p className="text-sm font-medium text-gray-500">{label}</p>
        <p className="text-2xl font-bold text-gray-900">{formatNumber(value)}</p>
      </div>
      {change !== undefined && (
        <div
          className={cn(
            'flex items-center gap-1 text-sm font-medium',
            change >= 0 ? 'text-green-600' : 'text-red-600',
          )}
        >
          {change >= 0 ? (
            <TrendingUp className="h-4 w-4" />
          ) : (
            <TrendingDown className="h-4 w-4" />
          )}
          {Math.abs(change)}%
        </div>
      )}
    </div>
  );
}
