import { isAdminAuthenticated } from '@/lib/auth';
import { createSession, listSessions } from '@/lib/session';

export async function GET() {
  const auth = await isAdminAuthenticated();
  if (!auth) return Response.json({ error: 'Unauthorized' }, { status: 401 });

  const sessions = await listSessions();
  return Response.json(sessions);
}

export async function POST(request: Request) {
  const auth = await isAdminAuthenticated();
  if (!auth) return Response.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await request.json();
  const { name, startAt, endAt } = body;

  if (!name || !startAt || !endAt) {
    return Response.json({ error: 'name, startAt, endAt are required' }, { status: 400 });
  }

  if (new Date(endAt) <= new Date(startAt)) {
    return Response.json({ error: 'endAt must be after startAt' }, { status: 400 });
  }

  const session = await createSession({ name, startAt, endAt });
  return Response.json(session, { status: 201 });
}
