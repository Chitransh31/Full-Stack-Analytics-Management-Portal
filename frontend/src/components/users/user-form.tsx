'use client';

import { useState, FormEvent } from 'react';
import { Modal } from '@/components/ui/modal';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useCreateUser } from '@/hooks/use-users';

interface UserFormProps {
  isOpen: boolean;
  onClose: () => void;
}

export function UserForm({ isOpen, onClose }: UserFormProps) {
  const [form, setForm] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    roleId: '',
  });

  const createUser = useCreateUser();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    createUser.mutate(form, {
      onSuccess: () => {
        onClose();
        setForm({ email: '', password: '', firstName: '', lastName: '', roleId: '' });
      },
    });
  };

  const update = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create User">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <Input
            id="firstName"
            label="First Name"
            value={form.firstName}
            onChange={update('firstName')}
            required
          />
          <Input
            id="lastName"
            label="Last Name"
            value={form.lastName}
            onChange={update('lastName')}
            required
          />
        </div>
        <Input
          id="email"
          label="Email"
          type="email"
          value={form.email}
          onChange={update('email')}
          required
        />
        <Input
          id="password"
          label="Password"
          type="password"
          value={form.password}
          onChange={update('password')}
          required
          minLength={8}
        />
        <Input
          id="roleId"
          label="Role ID"
          value={form.roleId}
          onChange={update('roleId')}
          placeholder="UUID of the role"
          required
        />
        <div className="flex justify-end gap-3">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" isLoading={createUser.isPending}>
            Create
          </Button>
        </div>
      </form>
    </Modal>
  );
}
