export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api/v1';

export const ROLES = {
  SUPER_ADMIN: 'super_admin',
  ADMIN: 'admin',
  MANAGER: 'manager',
  VIEWER: 'viewer',
} as const;

export const ROLE_LABELS: Record<string, string> = {
  super_admin: 'Super Admin',
  admin: 'Admin',
  manager: 'Manager',
  viewer: 'Viewer',
};

export const NAV_ITEMS = [
  { label: 'Dashboard', href: '/dashboard', icon: 'LayoutDashboard', minRole: ROLES.VIEWER },
  { label: 'Users', href: '/users', icon: 'Users', minRole: ROLES.ADMIN },
  { label: 'Analytics', href: '/analytics', icon: 'BarChart3', minRole: ROLES.VIEWER },
  { label: 'Settings', href: '/settings', icon: 'Settings', minRole: ROLES.VIEWER },
] as const;
