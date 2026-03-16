import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
import * as dotenv from 'dotenv';

dotenv.config();

const seed = async () => {
  const dataSource = new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    username: process.env.DB_USERNAME || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
    database: process.env.DB_NAME || 'analytics_portal',
    entities: ['src/**/*.entity.ts'],
    synchronize: true,
  });

  await dataSource.initialize();

  const roleRepo = dataSource.getRepository('RoleEntity');
  const userRepo = dataSource.getRepository('User');

  // Create roles
  const roles = [
    {
      name: 'super_admin',
      description: 'Full system access',
      permissions: ['*'],
    },
    {
      name: 'admin',
      description: 'User management and all analytics',
      permissions: ['users:read', 'users:write', 'analytics:read', 'analytics:write'],
    },
    {
      name: 'manager',
      description: 'View analytics and manage own team',
      permissions: ['analytics:read', 'analytics:write', 'users:read'],
    },
    {
      name: 'viewer',
      description: 'Read-only dashboard and analytics',
      permissions: ['analytics:read', 'dashboard:read'],
    },
  ];

  for (const roleData of roles) {
    const existing = await roleRepo.findOne({ where: { name: roleData.name } });
    if (!existing) {
      await roleRepo.save(roleRepo.create(roleData));
      console.log(`Created role: ${roleData.name}`);
    }
  }

  // Create super admin user
  const superAdminRole = await roleRepo.findOne({
    where: { name: 'super_admin' },
  });

  const existingAdmin = await userRepo.findOne({
    where: { email: 'admin@analytics-portal.com' },
  });

  if (!existingAdmin && superAdminRole) {
    const passwordHash = await bcrypt.hash('Admin@123!', 10);
    await userRepo.save(
      userRepo.create({
        email: 'admin@analytics-portal.com',
        passwordHash,
        firstName: 'System',
        lastName: 'Admin',
        roleId: superAdminRole.id,
        isActive: true,
        emailVerified: true,
      }),
    );
    console.log('Created super admin user: admin@analytics-portal.com');
  }

  await dataSource.destroy();
  console.log('Seed completed successfully');
};

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
