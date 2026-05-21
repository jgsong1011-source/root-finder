import { customAlphabet } from 'nanoid';
import { kv } from './kv';
import type { Session, SessionWithState } from '@/types';

const nanoid = customAlphabet('abcdefghijklmnopqrstuvwxyz0123456789', 5);

export async function getSessionState(code: string): Promise<SessionWithState> {
  const session = await kv.get<Session>(`session:${code}`);
  if (!session) return { state: 'NOT_FOUND' };

  const now = new Date();
  const start = new Date(session.startAt);
  const end = new Date(session.endAt);

  if (now < start) return { state: 'PENDING', session };
  if (now > end) return { state: 'EXPIRED', session };
  return { state: 'ACTIVE', session };
}

export async function createSession(data: {
  name: string;
  startAt: string;
  endAt: string;
}): Promise<Session> {
  const code = nanoid();
  const session: Session = {
    code,
    name: data.name,
    startAt: data.startAt,
    endAt: data.endAt,
    createdAt: new Date().toISOString(),
  };
  await kv.set(`session:${code}`, session);
  await kv.lpush('sessions:list', code);
  return session;
}

export async function listSessions(): Promise<Session[]> {
  const codes = await kv.lrange<string>('sessions:list', 0, 49);
  if (!codes.length) return [];
  const sessions = await Promise.all(
    codes.map((code) => kv.get<Session>(`session:${code}`))
  );
  return sessions.filter((s): s is Session => s !== null);
}
