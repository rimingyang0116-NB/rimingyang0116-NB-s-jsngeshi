
import { User } from '../types';

const STORAGE_KEY = 'jiushiniu_user_db';

interface UserRecord extends User {
  password?: string;
}

export const db = {
  getUser: (email: string): UserRecord | null => {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return null;
    const users = JSON.parse(data);
    return users[email] || null;
  },
  
  saveUser: (user: UserRecord) => {
    const data = localStorage.getItem(STORAGE_KEY);
    const users = data ? JSON.parse(data) : {};
    users[user.email] = user;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  },

  updateBalance: (email: string, amount: number) => {
    const user = db.getUser(email);
    if (user) {
      user.balance += amount;
      db.saveUser(user);
      return user;
    }
    return null;
  },

  setLifetime: (email: string) => {
    const user = db.getUser(email);
    if (user) {
      user.isLifetime = true;
      db.saveUser(user);
      return user;
    }
    return null;
  },

  verifyPassword: (email: string, password: string): User | null => {
    const user = db.getUser(email);
    if (user && user.password === password) {
      const { password: _, ...safeUser } = user;
      return { ...safeUser, isLoggedIn: true };
    }
    return null;
  }
};
