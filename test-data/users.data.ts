import { USER_ROLES } from '../config/constants';

/**
 * User interface
 */
export interface User {
  id?: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: string;
  phone?: string;
  address?: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
}

/**
 * Admin user
 */
export const adminUser: User = {
  email: process.env.ADMIN_USERNAME || 'admin@example.com',
  password: process.env.ADMIN_PASSWORD || 'Admin123!',
  firstName: 'Admin',
  lastName: 'User',
  role: USER_ROLES.ADMIN,
  phone: '555-0100',
  address: {
    street: '123 Admin Street',
    city: 'Admin City',
    state: 'AC',
    zipCode: '12345',
    country: 'USA',
  },
};

/**
 * Regular user
 */
export const regularUser: User = {
  email: process.env.USER_USERNAME || 'user@example.com',
  password: process.env.USER_PASSWORD || 'User123!',
  firstName: 'Regular',
  lastName: 'User',
  role: USER_ROLES.USER,
  phone: '555-0101',
  address: {
    street: '456 User Avenue',
    city: 'User City',
    state: 'UC',
    zipCode: '23456',
    country: 'USA',
  },
};

/**
 * Manager user
 */
export const managerUser: User = {
  email: process.env.MANAGER_USERNAME || 'manager@example.com',
  password: process.env.MANAGER_PASSWORD || 'Manager123!',
  firstName: 'Manager',
  lastName: 'User',
  role: USER_ROLES.MANAGER,
  phone: '555-0102',
  address: {
    street: '789 Manager Boulevard',
    city: 'Manager City',
    state: 'MC',
    zipCode: '34567',
    country: 'USA',
  },
};

/**
 * Guest user (no authentication)
 */
export const guestUser: User = {
  email: 'guest@example.com',
  password: '',
  firstName: 'Guest',
  lastName: 'User',
  role: USER_ROLES.GUEST,
};

/**
 * Test user for registration
 */
export const newUser: User = {
  email: `newuser_${Date.now()}@example.com`,
  password: 'NewUser123!',
  firstName: 'New',
  lastName: 'User',
  role: USER_ROLES.USER,
  phone: '555-0103',
  address: {
    street: '321 New User Lane',
    city: 'New City',
    state: 'NC',
    zipCode: '45678',
    country: 'USA',
  },
};

/**
 * Invalid users for negative testing
 */
export const invalidUsers = {
  invalidEmail: {
    email: 'invalid-email',
    password: 'Valid123!',
    firstName: 'Invalid',
    lastName: 'Email',
    role: USER_ROLES.USER,
  },
  invalidPassword: {
    email: 'valid@example.com',
    password: '123', // Too short
    firstName: 'Invalid',
    lastName: 'Password',
    role: USER_ROLES.USER,
  },
  emptyCredentials: {
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    role: USER_ROLES.USER,
  },
  nonExistentUser: {
    email: 'nonexistent@example.com',
    password: 'Password123!',
    firstName: 'Non',
    lastName: 'Existent',
    role: USER_ROLES.USER,
  },
};

/**
 * Get user by role
 * @param role - User role
 */
export function getUserByRole(role: string): User {
  switch (role) {
    case USER_ROLES.ADMIN:
      return adminUser;
    case USER_ROLES.MANAGER:
      return managerUser;
    case USER_ROLES.USER:
      return regularUser;
    case USER_ROLES.GUEST:
      return guestUser;
    default:
      return regularUser;
  }
}

/**
 * All valid users
 */
export const allUsers: User[] = [adminUser, regularUser, managerUser];

/**
 * Create test user with custom data
 * @param overrides - User property overrides
 */
export function createTestUser(overrides: Partial<User> = {}): User {
  const timestamp = Date.now();
  return {
    email: `testuser_${timestamp}@example.com`,
    password: 'Test123!',
    firstName: 'Test',
    lastName: 'User',
    role: USER_ROLES.USER,
    phone: '555-9999',
    ...overrides,
  };
}
