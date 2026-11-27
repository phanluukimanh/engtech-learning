// =============================================================================
// ENGTECH LEARNING - HỆ THỐNG QUẢN LÝ ĐÀO TẠO & HỖ TRỢ HỌC TẬP
// Tệp: src/data/dbStore.ts
// Mô tả: Kho dữ liệu 16 bảng chuẩn 1NF–3NF đồng bộ song song với Backend File DB (/api/db)
//        và LocalStorage + Quản lý Phiên Đăng nhập theo từng chức vụ
// =============================================================================

import { useState, useEffect } from 'react';
import { DatabaseSchema16Tables } from '../types/database';
import { SEED_DATABASE_16_TABLES } from './seedData';
import { AuthenticatedSession, buildSessionFromUser } from '../services/authService';

const STORAGE_KEY = 'ENGTECH_LEARNING_DB16_V3';
const SESSION_KEY = 'ENGTECH_LEARNING_AUTH_SESSION_V3';

type Listener = () => void;
const listeners = new Set<Listener>();

function cloneSeed(): DatabaseSchema16Tables {
  return JSON.parse(JSON.stringify(SEED_DATABASE_16_TABLES));
}

function syncToBackendDisk(data: DatabaseSchema16Tables): void {
  if (typeof window === 'undefined' || typeof fetch === 'undefined') return;
  fetch('/api/db', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }).catch(() => {
    // Fallback gracefully if running static build without Vite server
  });
}

function loadFromStorage(): DatabaseSchema16Tables {
  if (typeof window === 'undefined') return cloneSeed();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = cloneSeed();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      syncToBackendDisk(initial);
      return initial;
    }
    const parsed = JSON.parse(raw) as DatabaseSchema16Tables;
    if (!parsed.KHOAHOC || !parsed.GIAIDOAN_LOTRINH || !parsed.TAILIEU_BAIHOC) {
      const initial = cloneSeed();
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
      syncToBackendDisk(initial);
      return initial;
    }
    return parsed;
  } catch {
    return cloneSeed();
  }
}

let currentDb: DatabaseSchema16Tables = loadFromStorage();

// Khi khởi chạy trên trình duyệt, đồng bộ từ file vật lý webapp/database/trungtam_16_tables_db.json
if (typeof window !== 'undefined' && typeof fetch !== 'undefined') {
  fetch('/api/db')
    .then((res) => {
      if (res.ok) return res.json();
      syncToBackendDisk(currentDb);
      return null;
    })
    .then((diskDb: DatabaseSchema16Tables | null) => {
      if (diskDb && diskDb.KHOAHOC && diskDb.GIAIDOAN_LOTRINH && diskDb.TAILIEU_BAIHOC) {
        currentDb = diskDb;
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(currentDb));
        listeners.forEach((fn) => fn());
      }
    })
    .catch(() => {
      // Ignore if offline/static
    });
}

function loadInitialSession(): AuthenticatedSession | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const savedMand = JSON.parse(raw)?.mand as string | undefined;
    if (!savedMand) return null;
    const user = currentDb.NGUOIDUNG.find(
      (u) => u.mand === savedMand && u.trangthai === 'Hoạt động',
    );
    return user ? buildSessionFromUser(currentDb, user) : null;
  } catch {
    return null;
  }
}

let currentSession: AuthenticatedSession | null = loadInitialSession();

export function getDb(): DatabaseSchema16Tables {
  return currentDb;
}

export function updateDb(
  updater: (prev: DatabaseSchema16Tables) => DatabaseSchema16Tables,
): void {
  const next = updater(JSON.parse(JSON.stringify(currentDb)));
  currentDb = next;
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(currentDb));
  }
  syncToBackendDisk(currentDb);
  if (currentSession) {
    const refreshedUser = currentDb.NGUOIDUNG.find(
      (u) => u.mand === currentSession!.user.mand && u.trangthai === 'Hoạt động',
    );
    currentSession = refreshedUser ? buildSessionFromUser(currentDb, refreshedUser) : null;
  }
  listeners.forEach((fn) => fn());
}

export function resetToSeedData(): DatabaseSchema16Tables {
  currentDb = cloneSeed();
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(currentDb));
  }
  syncToBackendDisk(currentDb);
  if (currentSession) {
    const refreshedUser = currentDb.NGUOIDUNG.find(
      (u) => u.mand === currentSession!.user.mand,
    );
    currentSession = refreshedUser ? buildSessionFromUser(currentDb, refreshedUser) : null;
  }
  listeners.forEach((fn) => fn());
  return currentDb;
}

export function setAuthSession(session: AuthenticatedSession | null): void {
  currentSession = session;
  if (typeof window !== 'undefined') {
    if (session) {
      window.localStorage.setItem(SESSION_KEY, JSON.stringify({ mand: session.user.mand }));
    } else {
      window.localStorage.removeItem(SESSION_KEY);
    }
  }
  listeners.forEach((fn) => fn());
}

export async function reloadFromBackend(): Promise<boolean> {
  if (typeof window === 'undefined' || typeof fetch === 'undefined') return false;
  try {
    const res = await fetch('/api/db');
    if (!res.ok) return false;
    const diskDb = (await res.json()) as DatabaseSchema16Tables;
    if (diskDb && diskDb.KHOAHOC && diskDb.GIAIDOAN_LOTRINH && diskDb.TAILIEU_BAIHOC) {
      currentDb = diskDb;
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(currentDb));
      if (currentSession) {
        const refreshedUser = currentDb.NGUOIDUNG.find(
          (u) => u.mand === currentSession!.user.mand && u.trangthai === 'Hoạt động',
        );
        currentSession = refreshedUser ? buildSessionFromUser(currentDb, refreshedUser) : null;
      }
      listeners.forEach((fn) => fn());
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

export function useDatabaseStore() {
  const [db, setDb] = useState<DatabaseSchema16Tables>(currentDb);
  const [session, setSession] = useState<AuthenticatedSession | null>(currentSession);

  useEffect(() => {
    const listener = () => {
      setDb(currentDb);
      setSession(currentSession);
    };
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  return {
    db,
    session,
    updateDb,
    resetToSeedData,
    setAuthSession,
    reloadFromBackend,
  };
}
