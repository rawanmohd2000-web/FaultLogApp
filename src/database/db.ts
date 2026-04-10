import * as SQLite from 'expo-sqlite';
import { Platform } from 'react-native';
import { Fault, User } from '../models/types';

let db: SQLite.SQLiteDatabase | null = null;

// --- Web Fallback (Because Wasm requires COOP/COEP isolated headers for SharedArrayBuffer) ---
const IS_WEB = Platform.OS === 'web';

const getWebData = (key: string) => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
};

const saveWebData = (key: string, data: any) => {
  localStorage.setItem(key, JSON.stringify(data));
};

export async function getDatabase(): Promise<SQLite.SQLiteDatabase | null> {
  if (IS_WEB) {
    if (!localStorage.getItem('users')) saveWebData('users', []);
    if (!localStorage.getItem('faults')) saveWebData('faults', []);
    return null;
  }

  if (db) return db;
  db = await SQLite.openDatabaseAsync('FaultDB_v2');
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS faults (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      priority TEXT NOT NULL DEFAULT 'low',
      status TEXT NOT NULL DEFAULT 'unsolved',
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL
    );
  `);
  try {
    await db.execAsync("ALTER TABLE faults ADD COLUMN status TEXT NOT NULL DEFAULT 'unsolved';");
  } catch (e) {
    // Column already exists
  }
  return db;
}

// ─── Fault Operations ───

export async function insertFault(fault: Omit<Fault, 'id'>): Promise<boolean> {
  try {
    const now = new Date().toISOString();
    if (IS_WEB) {
      const faults = getWebData('faults');
      faults.push({ ...fault, status: fault.status || 'unsolved', id: Date.now(), createdAt: now, updatedAt: now });
      saveWebData('faults', faults);
      return true;
    }
    const database = await getDatabase();
    await database!.runAsync(
      'INSERT INTO faults (title, description, priority, status, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?)',
      [fault.title, fault.description, fault.priority, fault.status || 'unsolved', now, now]
    );
    return true;
  } catch (error) {
    console.error('Insert fault error:', error);
    return false;
  }
}

export async function updateFault(id: number, fault: Partial<Fault>): Promise<boolean> {
  try {
    const now = new Date().toISOString();
    if (IS_WEB) {
      const faults = getWebData('faults');
      const idx = faults.findIndex((f: Fault) => f.id === id);
      if (idx !== -1) {
        faults[idx] = { ...faults[idx], ...fault, updatedAt: now };
        saveWebData('faults', faults);
      }
      return true;
    }
    const database = await getDatabase();
    await database!.runAsync(
      'UPDATE faults SET title = ?, description = ?, priority = ?, status = ?, updatedAt = ? WHERE id = ?',
      [fault.title || '', fault.description || '', fault.priority || 'low', fault.status || 'unsolved', now, id]
    );
    return true;
  } catch (error) {
    console.error('Update fault error:', error);
    return false;
  }
}

export async function deleteFault(id: number): Promise<boolean> {
  try {
    if (IS_WEB) {
      const faults = getWebData('faults').filter((f: Fault) => f.id !== id);
      saveWebData('faults', faults);
      return true;
    }
    const database = await getDatabase();
    await database!.runAsync('DELETE FROM faults WHERE id = ?', [id]);
    return true;
  } catch (error) {
    console.error('Delete fault error:', error);
    return false;
  }
}

export async function getAllFaults(): Promise<Fault[]> {
  try {
    if (IS_WEB) {
      return getWebData('faults').sort((a: Fault, b: Fault) => 
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    }
    const database = await getDatabase();
    return await database!.getAllAsync<Fault>('SELECT * FROM faults ORDER BY createdAt DESC');
  } catch (error) {
    console.error('Get all faults error:', error);
    return [];
  }
}

export async function getFaultStats(): Promise<{ total: number; high: number; medium: number; low: number }> {
  try {
    if (IS_WEB) {
      const faults = getWebData('faults') as Fault[];
      return {
        total: faults.length,
        high: faults.filter(f => f.priority === 'high').length,
        medium: faults.filter(f => f.priority === 'medium').length,
        low: faults.filter(f => f.priority === 'low').length,
      };
    }
    const database = await getDatabase();
    const total = await database!.getFirstAsync<{ count: number }>('SELECT COUNT(*) as count FROM faults');
    const high = await database!.getFirstAsync<{ count: number }>("SELECT COUNT(*) as count FROM faults WHERE priority = 'high'");
    const medium = await database!.getFirstAsync<{ count: number }>("SELECT COUNT(*) as count FROM faults WHERE priority = 'medium'");
    const low = await database!.getFirstAsync<{ count: number }>("SELECT COUNT(*) as count FROM faults WHERE priority = 'low'");
    return {
      total: total?.count || 0,
      high: high?.count || 0,
      medium: medium?.count || 0,
      low: low?.count || 0,
    };
  } catch (error) {
    console.error('Get fault stats error:', error);
    return { total: 0, high: 0, medium: 0, low: 0 };
  }
}

// ─── User Operations ───

export async function registerUser(username: string, password: string): Promise<boolean> {
  try {
    if (IS_WEB) {
      const users = getWebData('users');
      if (users.find((u: User) => u.username === username)) return false;
      users.push({ id: Date.now(), username, password });
      saveWebData('users', users);
      return true;
    }
    const database = await getDatabase();
    await database!.runAsync(
      'INSERT INTO users (username, password) VALUES (?, ?)',
      [username, password]
    );
    return true;
  } catch (error) {
    console.error('Register user error:', error);
    return false;
  }
}

export async function loginUser(username: string, password: string): Promise<boolean> {
  try {
    if (IS_WEB) {
      const users = getWebData('users');
      return !!users.find((u: User) => u.username === username && u.password === password);
    }
    const database = await getDatabase();
    const result = await database!.getFirstAsync<User>(
      'SELECT * FROM users WHERE username = ? AND password = ?',
      [username, password]
    );
    return result !== null && result !== undefined;
  } catch (error) {
    console.error('Login user error:', error);
    return false;
  }
}
