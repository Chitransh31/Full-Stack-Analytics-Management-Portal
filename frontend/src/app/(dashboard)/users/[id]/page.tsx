'use client';

import { useParams } from 'next/navigation';
import { useUser } from '@/hooks/use-users';
import { UserDetailCard } from '@/components/users/user-detail-card';
import { Spinner } from '@/components/ui/spinner';

export default function UserDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: user, isLoading } = useUser(id);

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="text-center text-gray-500">User not found</div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">User Details</h1>
      <UserDetailCard user={user} />
    </div>
  );
}
