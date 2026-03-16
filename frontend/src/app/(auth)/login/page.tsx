import { LoginForm } from '@/components/auth/login-form';

export const metadata = { title: 'Login | Analytics Portal' };

export default function LoginPage() {
  return (
    <>
      <h2 className="mb-6 text-center text-xl font-semibold text-gray-900">
        Sign in to your account
      </h2>
      <LoginForm />
    </>
  );
}
