export interface Role {
  id: string;
  name: string;
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatarUrl?: string;
  isActive: boolean;
  emailVerified: boolean;
  role: Role;
  lastLoginAt?: string;
  createdAt: string;
  updatedAt: string;
}
