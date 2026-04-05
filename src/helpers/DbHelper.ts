import { User } from '../types';

interface DbUser {
  email: string;
  name: string;
  password: string;
  status: 'active' | 'inactive' | 'banned';
  role: 'user' | 'admin';
  createdAt: string;
}

// Simulated in-memory DB table. In a real project, replace with
// a database client (e.g. pg, mysql2, sqlite3).
const usersTable: DbUser[] = [
  {
    email: process.env.LOGIN_EMAIL ?? 'naresh1774978605464@gmail.com',
    name: 'Naresh Reddy',
    password: process.env.LOGIN_PASSWORD ?? 'Test@123',
    status: 'active',
    role: 'user',
    createdAt: '2024-01-01',
  },
];

export class DbHelper {
  // ─── Users ───────────────────────────────────────────────────────────────

  getUserByEmail(email: string): DbUser | undefined {
    return usersTable.find((u) => u.email === email);
  }

  getUserByName(name: string): DbUser | undefined {
    return usersTable.find((u) => u.name === name);
  }

  getAllUsers(): DbUser[] {
    return [...usersTable];
  }

  userExists(email: string): boolean {
    return usersTable.some((u) => u.email === email);
  }

  isUserActive(email: string): boolean {
    const user = this.getUserByEmail(email);
    return user?.status === 'active';
  }

  isValidCredentials(email: string, password: string): boolean {
    return usersTable.some((u) => u.email === email && u.password === password);
  }

  // ─── Mutations (simulated) ────────────────────────────────────────────────

  insertUser(user: DbUser): DbUser {
    if (this.userExists(user.email)) {
      throw new Error(`User with email ${user.email} already exists`);
    }
    usersTable.push(user);
    return user;
  }

  deleteUser(email: string): boolean {
    const index = usersTable.findIndex((u) => u.email === email);
    if (index === -1) return false;
    usersTable.splice(index, 1);
    return true;
  }

  updateUserStatus(email: string, status: DbUser['status']): boolean {
    const user = this.getUserByEmail(email);
    if (!user) return false;
    user.status = status;
    return true;
  }
}

// Legacy export kept for backward compat with existing db_spec.ts
export function getUserFromDB(email: string) {
  const db = new DbHelper();
  return db.getUserByEmail(email);
}
