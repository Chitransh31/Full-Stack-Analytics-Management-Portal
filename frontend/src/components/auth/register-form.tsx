'use client';

import { useState, FormEvent } from 'react';
import Link from 'next/link';
import { useRegister } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function RegisterForm() {
  const [form, setForm] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
  });
  const register = useRegister();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    register.mutate(form);
  };

  const update = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  return (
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
        placeholder="you@example.com"
        required
      />
      <Input
        id="password"
        label="Password"
        type="password"
        value={form.password}
        onChange={update('password')}
        placeholder="Min 8 chars, 1 uppercase, 1 number, 1 special"
        required
        minLength={8}
      />
      <Button type="submit" className="w-full" isLoading={register.isPending}>
        Create Account
      </Button>
      <p className="text-center text-sm text-gray-600">
        Already have an account?{' '}
        <Link href="/login" className="text-primary-600 hover:underline">
          Sign in
        </Link>
      </p>
    </form>
  );
}
