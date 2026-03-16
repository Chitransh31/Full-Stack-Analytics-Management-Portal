import { RegisterForm } from '@/components/auth/register-form';

export const metadata = { title: 'Register | Analytics Portal' };

export default function RegisterPage() {
  return (
    <>
      <h2 className="mb-6 text-center text-xl font-semibold text-gray-900">
        Create your account
      </h2>
      <RegisterForm />
    </>
  );
}
