'use client';

import { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import { useUsers } from '@/hooks/use-users';
import { useDebounce } from '@/hooks/use-debounce';
import { UserTable } from '@/components/users/user-table';
import { UserForm } from '@/components/users/user-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuthStore } from '@/stores/auth-store';
import { ROLES } from '@/lib/constants';

export default function UsersPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const debouncedSearch = useDebounce(search);
  const { hasMinRole } = useAuthStore();

  const { data, isLoading } = useUsers({
    page,
    limit: 20,
    search: debouncedSearch || undefined,
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Users</h1>
        {hasMinRole(ROLES.SUPER_ADMIN) && (
          <Button onClick={() => setIsFormOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add User
          </Button>
        )}
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        <Input
          className="pl-10"
          placeholder="Search users..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />
      </div>

      <UserTable
        users={data?.data || []}
        page={page}
        totalPages={data?.meta?.totalPages || 1}
        isLoading={isLoading}
        onPageChange={setPage}
      />

      <UserForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
    </div>
  );
}
