'use client';

import { User } from '@/types/user';
import { DataTable } from '@/components/ui/data-table';
import { Badge } from '@/components/ui/badge';
import { ROLE_LABELS } from '@/lib/constants';
import { formatDate } from '@/lib/utils';
import Link from 'next/link';

interface UserTableProps {
  users: User[];
  page: number;
  totalPages: number;
  isLoading: boolean;
  onPageChange: (page: number) => void;
}

export function UserTable({
  users,
  page,
  totalPages,
  isLoading,
  onPageChange,
}: UserTableProps) {
  const columns = [
    {
      key: 'name',
      label: 'Name',
      render: (user: User) => (
        <Link
          href={`/users/${user.id}`}
          className="font-medium text-primary-600 hover:underline"
        >
          {user.firstName} {user.lastName}
        </Link>
      ),
    },
    { key: 'email', label: 'Email' },
    {
      key: 'role',
      label: 'Role',
      render: (user: User) => (
        <Badge variant="info">
          {ROLE_LABELS[user.role?.name] || user.role?.name}
        </Badge>
      ),
    },
    {
      key: 'isActive',
      label: 'Status',
      render: (user: User) => (
        <Badge variant={user.isActive ? 'success' : 'danger'}>
          {user.isActive ? 'Active' : 'Inactive'}
        </Badge>
      ),
    },
    {
      key: 'createdAt',
      label: 'Joined',
      render: (user: User) => formatDate(user.createdAt),
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={users}
      page={page}
      totalPages={totalPages}
      onPageChange={onPageChange}
      isLoading={isLoading}
    />
  );
}
